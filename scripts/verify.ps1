#requires -Version 5.1
<# Public checkout integrity check. Read-only. Works in Windows PowerShell 5.1 and PowerShell 7+. #>
[CmdletBinding()]
param([string]$Root)
$ErrorActionPreference = 'Stop'
if ([string]::IsNullOrWhiteSpace($Root)) { $Root = Split-Path -Parent $PSScriptRoot }
$rootPath = (Resolve-Path -LiteralPath $Root).Path
$failures = New-Object System.Collections.Generic.List[string]
function Check($condition, [string]$message) { if (-not $condition) { $script:failures.Add($message) } }
function Hash-Lower([string]$file) { (Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash.ToLowerInvariant() }

$required = @(
  'README.md','LICENSE','NOTICE.md','SECURITY.md','CHANGELOG.md','STATUS.md','SHA256SUMS.txt','.gitignore',
  'docs/acceptance-report.zh-CN.md','docs/acceptance-report.en.md','docs/threat-model.md','docs/upstream-proposal.md',
  'scripts/verify.ps1','scripts/check-public-safety.mjs','scripts/make-integrity.mjs','scripts/build-guard.ps1','scripts/package-release.ps1',
  'source/package.json','source/desktop-runtime.json','source/lib/main.js','source/lib/client.js','source/lib/update-uac.cjs','source/tools/build-asar.cjs',
  'guard/Common.cs','guard/GuardCore.cs','guard/Program.cs','guard/ReleaseSigner.cs','guard/DshUpdateGuard.exe',
  'launcher/Launcher.cs','launcher/DshUpdateLauncher.exe',
  'tests/update-uac-manager.test.cjs','tests/trusted-update-client.test.cjs','tests/submit-timeout.test.cjs','tests/guard-harness.mjs','tests/launcher-harness.mjs','tests/acl-scope.test.cs',
  'evidence/README.md','evidence/final/guard-audit-full.jsonl','evidence/final/manifest-v2.0.31.redacted.json',
  'evidence/final/00-before-update-2.0.30-silent-mode-enabled.png','evidence/final/01-v2.0.31-update-found.png',
  'evidence/final/02-downloaded-signature-sha-verified.png','evidence/final/03-installing-submitting-guard.png',
  'evidence/final/04-after-restart-v2.0.31-silent-mode-persisted.png','evidence/final/08-after-update-back-to-ordinary-uac.png'
)
foreach ($rel in $required) {
  $file = Join-Path $rootPath $rel
  Check (Test-Path -LiteralPath $file -PathType Leaf) "missing required file: $rel"
  if (Test-Path -LiteralPath $file -PathType Leaf) { Check ((Get-Item -LiteralPath $file).Length -gt 0) "empty required file: $rel" }
}

# Verify every entry in the canonical checksum manifest against actual bytes.
$manifestPath = Join-Path $rootPath 'SHA256SUMS.txt'
$seen = @{}
if (Test-Path -LiteralPath $manifestPath) {
  $lineNo = 0
  foreach ($line in [IO.File]::ReadAllLines($manifestPath)) {
    $lineNo++
    if ($line -match '^([0-9a-f]{64})  ([^/][^*?<>|"]*)$') {
      $expected = $Matches[1]; $rel = $Matches[2].Replace('\','/')
      Check (-not $rel.Contains('..')) "path traversal in manifest line $lineNo"
      Check (-not $seen.ContainsKey($rel)) "duplicate manifest entry: $rel"
      $seen[$rel] = $true
      $full = Join-Path $rootPath ($rel.Replace('/','\'))
      if (Test-Path -LiteralPath $full -PathType Leaf) {
        $actual = Hash-Lower $full
        Check ($actual -eq $expected) "sha256 mismatch: $rel"
      } else { $failures.Add("manifest file missing: $rel") }
    } else { $failures.Add("malformed SHA256SUMS line $lineNo") }
  }
  Check ($seen.Count -ge $required.Count) 'checksum manifest has unexpectedly few entries'
  foreach ($need in @('source/lib/update-uac.cjs','guard/DshUpdateGuard.exe','launcher/DshUpdateLauncher.exe','evidence/final/guard-audit-full.jsonl','STATUS.md')) {
    Check ($seen.ContainsKey($need)) "manifest missing core artifact: $need"
  }
  # Catch unreferenced files in the checkout (generated excluded directories are allowed).
  $excluded = @('.git','node_modules','dist')
  $all = Get-ChildItem -LiteralPath $rootPath -Recurse -File -Force | Where-Object {
    $parts = $_.FullName.Substring($rootPath.Length+1).Split('\')
    (-not ($parts | Where-Object { $excluded -contains $_ })) -and $_.Name -ne 'SHA256SUMS.txt'
  }
  foreach ($f in $all) {
    $rel = $f.FullName.Substring($rootPath.Length+1).Replace('\','/')
    Check ($seen.ContainsKey($rel)) "file not covered by SHA256SUMS.txt: $rel"
  }
}

# JSON syntax and screenshot container sanity.
Get-ChildItem -LiteralPath (Join-Path $rootPath 'evidence/final') -Filter '*.json' | ForEach-Object {
  $jsonFile = $_
  try { $null = Get-Content -Raw -LiteralPath $jsonFile.FullName | ConvertFrom-Json } catch { $failures.Add("invalid JSON: evidence/final/$($jsonFile.Name)") }
}
$jsonChecks = @('package.json','source/package.json','source/desktop-runtime.json')
foreach ($rel in $jsonChecks) {
  try { $null = Get-Content -Raw -LiteralPath (Join-Path $rootPath $rel) | ConvertFrom-Json } catch { $failures.Add("invalid JSON: $rel") }
}
Get-ChildItem -LiteralPath (Join-Path $rootPath 'evidence/final') -Filter '*.png' | ForEach-Object {
  $b = [IO.File]::ReadAllBytes($_.FullName)
  $signature = [BitConverter]::ToString($b,0,8)
  Check ($signature -eq '89-50-4E-47-0D-0A-1A-0A') "bad PNG signature: $($_.Name)"
  Check ($b.Length -gt 1000) "suspiciously small screenshot: $($_.Name)"
}
foreach ($rel in @('guard/DshUpdateGuard.exe','guard/ReleaseSigner.exe','launcher/DshUpdateLauncher.exe')) {
  $path = Join-Path $rootPath $rel
  if (Test-Path -LiteralPath $path) {
    $b = [IO.File]::ReadAllBytes($path); Check ($b.Length -gt 2 -and $b[0] -eq 0x4d -and $b[1] -eq 0x5a) "not a PE executable: $rel"
  }
}
$auditPath = Join-Path $rootPath 'evidence/final/guard-audit-full.jsonl'
if (Test-Path -LiteralPath $auditPath) {
  $rows = [IO.File]::ReadAllLines($auditPath, [Text.Encoding]::UTF8)
  $parsed = 0
  foreach ($row in $rows) { if ($row.Trim()) { try { $null = $row | ConvertFrom-Json; $parsed++ } catch { $failures.Add('malformed guard audit JSONL line') } } }
  Check ($parsed -gt 0) 'guard audit log is empty'
  $joined = $rows -join "`n"
  Check ($joined.Contains('5ef22707aff310f1e34b425c5bb06089')) 'final committed transaction missing from audit'
  Check ($joined.Contains('"op":"update.rollback"')) 'rollback evidence missing from audit'
}

if ($failures.Count -gt 0) {
  $failures | ForEach-Object { Write-Output "[FAIL] $_" }
  Write-Output "VERIFY FAILED: $($failures.Count) issue(s)"
  exit 1
}
Write-Output "VERIFY OK: $($seen.Count) checksummed files; $($required.Count) required paths; JSON, PNG, PE and audit evidence valid."

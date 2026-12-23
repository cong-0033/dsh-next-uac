#requires -Version 5.1
<# Build a clean public snapshot from the working tree (outside .git), then emit a .sha256 sidecar.
   Upload only the resulting zip, its sidecar and STATUS.md. Never upload the private workshop directory. #>
[CmdletBinding()]
param(
  [string]$Version = '2.0.31-next',
  [string]$OutputDirectory
)
$ErrorActionPreference = 'Stop'
if ([string]::IsNullOrWhiteSpace($OutputDirectory)) { $OutputDirectory = Join-Path (Split-Path -Parent $PSScriptRoot) 'dist' }
$repo = (Resolve-Path -LiteralPath (Split-Path -Parent $PSScriptRoot)).Path
$out = [IO.Path]::GetFullPath([Environment]::ExpandEnvironmentVariables($OutputDirectory))
New-Item -ItemType Directory -Path $out -Force | Out-Null
$base = "dsh-next-uac-$Version"
$stageParent = Join-Path $out '.release-stage'
$stage = Join-Path $stageParent $base
if (Test-Path -LiteralPath $stageParent) { Remove-Item -LiteralPath $stageParent -Recurse -Force }
New-Item -ItemType Directory -Path $stage -Force | Out-Null
$excludeDirs = @('.git','node_modules','dist')
Get-ChildItem -LiteralPath $repo -Force | ForEach-Object {
  if ($_.PSIsContainer -and $excludeDirs -contains $_.Name) { return }
  if ($_.Name -match '\.zip$|\.zip\.sha256$') { return }
  Copy-Item -LiteralPath $_.FullName -Destination $stage -Recurse -Force
}
$zip = Join-Path $out "$base-public.zip"
if (Test-Path -LiteralPath $zip) { Remove-Item -LiteralPath $zip -Force }
Add-Type -AssemblyName System.IO.Compression.FileSystem
[IO.Compression.ZipFile]::CreateFromDirectory($stage,$zip,[IO.Compression.CompressionLevel]::Optimal,$true)
$sha = (Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash.ToLowerInvariant()
$sidecar = "$zip.sha256"
[IO.File]::WriteAllText($sidecar, "$sha  $(Split-Path -Leaf $zip)`n", (New-Object System.Text.UTF8Encoding($false)))
Remove-Item -LiteralPath $stageParent -Recurse -Force
Write-Output ("PACKAGED {0}`nbytes={1}`nsha256={2}`nsidecar={3}" -f (Split-Path -Leaf $zip),(Get-Item -LiteralPath $zip).Length,$sha,(Split-Path -Leaf $sidecar))

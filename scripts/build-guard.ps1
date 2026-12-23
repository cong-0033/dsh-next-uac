#requires -Version 5.1
<# Rebuild the .NET Framework 4.x guard, release signer and launcher from source into dist/bin.
   This is a reproducibility aid, not a signed production build. Existing recorded binaries are untouched. #>
[CmdletBinding()]
param([string]$OutDir)
$ErrorActionPreference = 'Stop'
if ([string]::IsNullOrWhiteSpace($OutDir)) { $OutDir = Join-Path (Split-Path -Parent $PSScriptRoot) 'dist\bin' }
$repo = (Resolve-Path -LiteralPath (Split-Path -Parent $PSScriptRoot)).Path
$csc = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
if (-not (Test-Path -LiteralPath $csc)) { $csc = Join-Path $env:WINDIR 'Microsoft.NET\Framework\v4.0.30319\csc.exe' }
if (-not (Test-Path -LiteralPath $csc)) { throw 'Could not find the .NET Framework 4.x C# compiler (csc.exe).' }
$out = [IO.Path]::GetFullPath([Environment]::ExpandEnvironmentVariables($OutDir))
New-Item -ItemType Directory -Path $out -Force | Out-Null
function Build-Exe([string]$name, [string[]]$sources, [string[]]$references) {
  $target = Join-Path $out $name
  $argsList = @('/nologo','/optimize+','/target:exe',('/out:' + $target))
  $argsList += $references | ForEach-Object { '/r:' + $_ }
  $argsList += $sources
  & $csc @argsList
  if ($LASTEXITCODE -ne 0 -or -not (Test-Path -LiteralPath $target)) { throw "csc failed for $name (exit $LASTEXITCODE)" }
  $h = (Get-FileHash -Algorithm SHA256 -LiteralPath $target).Hash.ToLowerInvariant()
  Write-Output ("built {0}  bytes={1}  sha256={2}" -f $name,(Get-Item -LiteralPath $target).Length,$h)
}
$guardSrc = @('Common.cs','GuardCore.cs','Program.cs') | ForEach-Object { Join-Path $repo ('guard\' + $_) }
Build-Exe 'DshUpdateGuard.exe' $guardSrc @('System.ServiceProcess.dll','System.Web.Extensions.dll','System.IO.Compression.dll','System.IO.Compression.FileSystem.dll')
Build-Exe 'ReleaseSigner.exe' @((Join-Path $repo 'guard\ReleaseSigner.cs')) @('System.Security.dll')
$launcherSrc = @((Join-Path $repo 'guard\Common.cs'),(Join-Path $repo 'guard\GuardCore.cs'),(Join-Path $repo 'launcher\Launcher.cs'))
Build-Exe 'DshUpdateLauncher.exe' $launcherSrc @('System.Web.Extensions.dll','System.IO.Compression.dll','System.IO.Compression.FileSystem.dll')
Write-Output 'Build output is unsigned test material. Compare against the source tree/hashes before publishing; do not sign with a production key.'

# Creates a "TEKTON GAMES" desktop shortcut to the launcher, with the Tekton Games logo as its icon.
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$ico = Join-Path $root "hub\tekton.ico"
if (-not (Test-Path $ico)) { & (Join-Path $PSScriptRoot "make-logo-assets.ps1") | Out-Null }

$desktop = [Environment]::GetFolderPath("Desktop")
$lnkPath = Join-Path $desktop "TEKTON GAMES.lnk"
if (Test-Path $lnkPath) { Remove-Item $lnkPath }   # recreate so Windows picks up a changed icon
$shell = New-Object -ComObject WScript.Shell
$lnk = $shell.CreateShortcut($lnkPath)
$lnk.TargetPath = Join-Path $root "TEKTON GAMES.bat"
$lnk.WorkingDirectory = $root
$lnk.IconLocation = "$ico,0"
$lnk.WindowStyle = 7   # start the console minimized
$lnk.Description = "Play Tekton Games"
$lnk.Save()
Write-Host "Shortcut created: $lnkPath"

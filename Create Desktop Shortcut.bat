@echo off
rem Puts a "TEKTON GAMES" shortcut with its own icon on your desktop.
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "tools\create-shortcut.ps1"
pause

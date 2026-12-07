@echo off
rem TEKTON GAMES launcher: double-click to start the game hub.
rem Every start downloads the newest version of each game from GitHub and rebuilds the games that changed,
rem then starts the local game server and opens the hub in your browser. Close this window to stop all games.
title TEKTON GAMES
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Get it from https://nodejs.org and run this launcher again.
  pause
  exit /b 1
)
where git >nul 2>nul
if errorlevel 1 (
  echo Git is not installed. Get it from https://git-scm.com and run this launcher again.
  pause
  exit /b 1
)

echo Checking GitHub for game updates...
node tools\build-games.mjs
if errorlevel 1 (
  echo.
  echo Some games could not be updated - see the messages above. The others will still start.
  echo.
)

rem Already running? The update above is already live - just open the hub.
netstat -ano | findstr /r /c:"127.0.0.1:4400 .*LISTENING" >nul
if not errorlevel 1 (
  echo.
  echo TEKTON GAMES is already running - opening the hub. Reload any game tab that is already open.
  start "" http://127.0.0.1:4400/
  exit /b 0
)

node tools\server.mjs --open
pause

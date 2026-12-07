@echo off
rem Downloads the newest version of every game from GitHub and rebuilds every game from scratch.
rem (The TEKTON GAMES launcher already does the update on every start; use this if a build looks broken.)
title TEKTON GAMES - rebuild games
cd /d "%~dp0"
node tools\build-games.mjs --force
pause

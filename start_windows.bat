@echo off
chcp 65001 >nul
title Awn - Personal AI Launcher
cd /d "%~dp0"
echo Starting Awn on http://localhost:8765 ...
start "" http://localhost:8765
where python >nul 2>nul
if %errorlevel%==0 (
  python -m http.server 8765 --bind 127.0.0.1
) else (
  echo Python not found. Opening index.html directly...
  echo For full offline PWA + Vault encryption, please install Python from https://www.python.org/
  start "" "%~dp0index.html"
  pause
)

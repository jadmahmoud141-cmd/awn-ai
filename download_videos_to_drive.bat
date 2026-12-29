@echo off
chcp 65001 >nul
title Awn - Download Videos to Google Drive
cd /d "%~dp0"
if not exist "awn-videos.txt" (
  echo [!] awn-videos.txt not found next to this script.
  echo Open Awn -> Videos & Drive -> click "Download awn-videos.txt" and place it here.
  pause
  exit /b 1
)
where yt-dlp >nul 2>nul
if %errorlevel% neq 0 (
  echo [!] yt-dlp is not installed yet.
  echo Installing yt-dlp via pip...
  pip install -U yt-dlp
)
set "DRIVE_DIR=G:\My Drive\AwnVideos"
if not exist "G:\My Drive" (
  set /p "DRIVE_DIR=Enter your Google Drive folder path (example: C:\Users\You\Google Drive\AwnVideos): "
)
if not exist "%DRIVE_DIR%" mkdir "%DRIVE_DIR%"
echo Downloading videos into: %DRIVE_DIR%
yt-dlp -f "bv*+ba/b" --merge-output-format mp4 -P "%DRIVE_DIR%" -a "awn-videos.txt"
echo.
echo Done! Google Drive for Desktop will sync all videos automatically.
pause

#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
if [ ! -f "awn-videos.txt" ]; then
  echo "awn-videos.txt not found. Export it from Awn -> Videos & Drive first."
  exit 1
fi
if ! command -v yt-dlp >/dev/null 2>&1; then
  echo "Installing yt-dlp..."
  python3 -m pip install -U yt-dlp
fi
read -r -p "Google Drive folder path [default: ./AwnVideos]: " DRIVE_DIR
DRIVE_DIR="${DRIVE_DIR:-./AwnVideos}"
mkdir -p "$DRIVE_DIR"
yt-dlp -f "bv*+ba/b" --merge-output-format mp4 -P "$DRIVE_DIR" -a "awn-videos.txt"
echo "Done! Saved to: $DRIVE_DIR"

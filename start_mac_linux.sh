#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
PORT=8765
echo "Starting Awn on http://localhost:${PORT} ..."
if command -v open >/dev/null 2>&1; then
  (sleep 1 && open "http://localhost:${PORT}") &
elif command -v xdg-open >/dev/null 2>&1; then
  (sleep 1 && xdg-open "http://localhost:${PORT}") &
fi
exec python3 -m http.server "${PORT}" --bind 127.0.0.1

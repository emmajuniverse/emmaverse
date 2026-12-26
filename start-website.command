#!/bin/bash
# Double-click this file to try the website on this computer.
cd "$(dirname "$0")" || exit 1
PORT=8000
ADDRESS="http://localhost:$PORT"

if lsof -iTCP:$PORT -sTCP:LISTEN >/dev/null 2>&1; then
  echo "Something is already running at $ADDRESS."
  echo "If you can't see your website there, close other Terminal windows and try again."
  open "$ADDRESS"
  exit 0
fi

echo "Your website is running at $ADDRESS"
echo "Leave this window open while you work. Close it when you're done."
(sleep 1; open "$ADDRESS") &
python3 -m http.server $PORT --bind 127.0.0.1

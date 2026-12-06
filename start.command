#!/bin/bash
# Double-click this file to open Langkah in your browser.
# It always uses the same address, so your saved progress is always found.
cd "$(dirname "$0")"
PORT=5517
if ! lsof -iTCP:$PORT -sTCP:LISTEN >/dev/null 2>&1; then
  python3 -m http.server $PORT --bind 127.0.0.1 >/dev/null 2>&1 &
  SERVER=$!
  sleep 1
fi
open "http://localhost:$PORT"
echo ""
echo "  Langkah is running at http://localhost:$PORT"
echo "  Keep this window open while you study. Close it when you're done."
echo ""
[ -n "$SERVER" ] && wait $SERVER

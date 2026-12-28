#!/usr/bin/env bash
set -e
cd -- "$(dirname -- "$0")"
PORT="${1:-8000}"
echo "HydroTerrain: http://127.0.0.1:$PORT (SSH forwarding for remote access)"
exec python3 -m http.server "$PORT" --bind 127.0.0.1

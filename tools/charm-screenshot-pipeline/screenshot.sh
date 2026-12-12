#!/bin/sh
# Capture a Charm app at 480x480 and frame it in the rendered bezel.
# Usage: ./screenshot.sh <url-or-local-html> <out.png> [--click "Text"]...
set -eu
here=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
target=$1; out=$2; shift 2
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
node "$here/capture.mjs" "$target" --out "$tmp" --name screen "$@"
python3 "$here/frame.py" "$tmp/screen.png" "$out"

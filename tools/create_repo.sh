#!/usr/bin/env bash
set -euo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"
echo "Repository already reconstructed at: $HERE"
echo "To verify files:"
find "$HERE" -maxdepth 3 -type f | sort

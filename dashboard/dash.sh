#!/usr/bin/env bash
#
# Launch the Career-Ops dashboard TUI.
# Builds the Go binary from this script's directory, then runs it
# against the parent careerops project folder.
#
set -euo pipefail

# Resolve the directory this script lives in, so it works from anywhere.
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

echo "Building career-dashboard..."
go build -o career-dashboard .

echo "Launching dashboard..."
exec ./career-dashboard --path ..

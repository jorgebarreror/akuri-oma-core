#!/usr/bin/env bash
# Install the Akuri-OMA engine into a local virtualenv.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PY="${PYTHON:-python3}"

"$PY" -m venv "$ROOT/oma/mcp/.venv"
"$ROOT/oma/mcp/.venv/bin/python" -m pip install --upgrade pip >/dev/null
"$ROOT/oma/mcp/.venv/bin/pip" install "mcp[cli]>=2.2.0" "pyyaml>=6.0.3"

echo "OK: $ROOT/oma/mcp/.venv"
echo "run: AKURI_ROOT=$ROOT $ROOT/oma/mcp/.venv/bin/python $ROOT/oma/mcp/server.py"

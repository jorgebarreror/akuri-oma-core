#!/usr/bin/env bash
# Fixtures del runner: PASS (exit 0), FAIL (exit 1) y check-audit en ambos.
set -u
cd "$(dirname "$0")"
PORT=${PORT:-8899}
OUT_PASS=${OUT_PASS:-/tmp/akuri-browser-audit/pass}
OUT_FAIL=${OUT_FAIL:-/tmp/akuri-browser-audit/fail}

cleanup() { [ -n "${SERVER_PID:-}" ] && kill "$SERVER_PID" 2>/dev/null; }
trap cleanup EXIT

python3 -m http.server "$PORT" --bind 127.0.0.1 --directory . >/tmp/akuri-browser-audit-server.log 2>&1 &
SERVER_PID=$!
for _ in $(seq 1 40); do
  curl -sf "http://127.0.0.1:$PORT/app.html" >/dev/null && break
  sleep 0.25
done

rm -rf "$OUT_PASS" "$OUT_FAIL"
node ../tools/audit.mjs spec-pass.json --out "$OUT_PASS" --allow-dirty
PASS_EXIT=$?
node ../tools/audit.mjs spec-fail.json --out "$OUT_FAIL" --allow-dirty
FAIL_EXIT=$?

python3 ../tools/check-audit.py "$OUT_PASS" --allow-dirty
CHECK_PASS=$?
python3 ../tools/check-audit.py "$OUT_FAIL" --allow-dirty
CHECK_FAIL=$?

echo "---"
echo "pass exit=$PASS_EXIT (esperado 0)"
echo "fail exit=$FAIL_EXIT (esperado 1)"
echo "check pass=$CHECK_PASS (esperado 0)"
echo "check fail=$CHECK_FAIL (esperado 0: un FAIL válido también es un informe válido)"

[ "$PASS_EXIT" -eq 0 ] && [ "$FAIL_EXIT" -eq 1 ] && [ "$CHECK_PASS" -eq 0 ] && [ "$CHECK_FAIL" -eq 0 ]

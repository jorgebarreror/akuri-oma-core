import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
FIXTURES = os.path.join(ROOT, "fixtures-backlog")
CHECK = os.path.join(ROOT, "check_backlog.py")


def main():
    rows = []
    mismatches = 0
    for name in sorted(os.listdir(FIXTURES)):
        case_dir = os.path.join(FIXTURES, name)
        if not os.path.isdir(case_dir):
            continue
        with open(os.path.join(case_dir, "expected.json"), encoding="utf-8") as fh:
            expected = json.load(fh)
        proc = subprocess.run(
            [sys.executable, CHECK, "--repo", case_dir], capture_output=True, text=True
        )
        output = proc.stdout + proc.stderr
        got = "PASS" if proc.returncode == 0 else "FAIL"
        missing = [code for code in expected["codes"] if code not in output]
        ok = got == expected["verdict"] and not missing
        if not ok:
            mismatches += 1
            print("MISMATCH DETAIL {}".format(name))
            print("  expected: {} {} got: {}".format(expected["verdict"], expected["codes"], got))
            print("  missing: {}".format(missing))
            print("  output:\n{}".format(output))
        rows.append((name, got, expected["verdict"], "OK" if ok else "MISMATCH"))

    width = max(len(row[0]) for row in rows) if rows else 10
    print("{:<{w}} | {:<4} | {:<4} | {}".format("case", "got", "want", "OK", w=width))
    print("-" * (width + 18))
    for name, got, want, status in rows:
        print("{:<{w}} | {:<4} | {:<4} | {}".format(name, got, want, status, w=width))
    print("\n{}/{} fixtures OK".format(len(rows) - mismatches, len(rows)))
    return 1 if mismatches else 0


if __name__ == "__main__":
    sys.exit(main())

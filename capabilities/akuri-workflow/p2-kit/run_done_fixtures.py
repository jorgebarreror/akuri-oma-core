import json
import os
import shutil
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.abspath(__file__))
FIXTURES = os.path.join(ROOT, "fixtures-done")


def run_check(repo):
    tmp = tempfile.mkdtemp(prefix="p2-done-")
    try:
        work = os.path.join(tmp, os.path.basename(repo))
        shutil.copytree(repo, work)
        proc = subprocess.run(
            [sys.executable, os.path.join(ROOT, "check_story_done.py"), "--repo", work],
            capture_output=True,
            text=True,
        )
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    verdict = "PASS" if proc.returncode == 0 else "FAIL"
    return verdict, proc.stdout + proc.stderr


def main():
    rows = []
    mismatches = 0
    for name in sorted(os.listdir(FIXTURES)):
        repo = os.path.join(FIXTURES, name)
        if not os.path.isdir(repo):
            continue
        with open(os.path.join(repo, "expected.json"), encoding="utf-8") as fh:
            expected = json.load(fh)

        got, output = run_check(repo)
        want = expected["check_story_done"]
        codes = expected.get("codes") or []
        missing_codes = [code for code in codes if code not in output]

        ok = got == want and not missing_codes
        if not ok:
            mismatches += 1
            print("MISMATCH DETAIL {}".format(name))
            print("  expected verdict: {} got: {}".format(want, got))
            print("  expected codes: {}".format(codes))
            print("  missing codes: {}".format(missing_codes))
            print("  output:\n{}".format(output))

        rows.append((name, got, want, "OK" if ok else "MISMATCH"))

    width = max(len(row[0]) for row in rows) if rows else 10
    print("{:<{w}} | {:<4} | {:<4} | {}".format("case", "got", "want", "OK", w=width))
    print("-" * (width + 18))
    for name, got, want, status in rows:
        print("{:<{w}} | {:<4} | {:<4} | {}".format(name, got, want, status, w=width))

    print("\n{}/{} fixtures OK".format(len(rows) - mismatches, len(rows)))
    return 1 if mismatches else 0


if __name__ == "__main__":
    sys.exit(main())

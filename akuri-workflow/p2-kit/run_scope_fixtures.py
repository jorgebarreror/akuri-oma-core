import json
import os
import shutil
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.abspath(__file__))
FIXTURES = os.path.join(ROOT, "fixtures-scope")
CHECK = os.path.join(ROOT, "check.py")


def git(repo, *args):
    proc = subprocess.run(
        ["git", "-C", repo, *args], capture_output=True, text=True
    )
    if proc.returncode != 0:
        raise RuntimeError("git {}: {}".format(" ".join(args), proc.stderr.strip()))
    return proc.stdout


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(text)


def ficha(case):
    paths = "\n".join("    - {}".format(p) for p in case["scope_paths"])
    return (
        "---\n"
        "id: US-1\n"
        "branch: {}\n"
        "base: main\n"
        "status: ready\n"
        "scope:\n"
        "  paths:\n"
        "{}\n"
        "  touches_shared: []\n"
        "---\n"
        "\n"
        "# US-1 — caso de alcance\n"
    ).format(case["ficha_branch"], paths)


def build_repo(case):
    repo = tempfile.mkdtemp(prefix="akuri-scope-")
    git(repo, "init", "-q")
    git(repo, "symbolic-ref", "HEAD", "refs/heads/main")
    git(repo, "config", "user.email", "scope@example.com")
    git(repo, "config", "user.name", "scope fixture")
    write(os.path.join(repo, "README.md"), "base\n")
    git(repo, "add", "-A")
    git(repo, "commit", "-q", "-m", "base")
    if case["head"] != "main":
        git(repo, "checkout", "-q", "-b", case["head"])
    work_root = case.get("work_root", "")
    ficha_rel = (
        os.path.join(work_root, ".akuri", "on-course.md")
        if work_root
        else os.path.join(".akuri", "on-course.md")
    )
    write(os.path.join(repo, ficha_rel), ficha(case))
    for name in case["files"]:
        write(os.path.join(repo, name), "export const x = 1;\n")
    git(repo, "add", "-A")
    git(repo, "commit", "-q", "-m", "work")
    for name in case.get("untracked", []):
        write(os.path.join(repo, name), "export const x = 1;\n")
    return repo


def run_case(case_dir):
    with open(os.path.join(case_dir, "expected.json"), encoding="utf-8") as fh:
        case = json.load(fh)
    repo = build_repo(case)
    try:
        work_root = case.get("work_root", "")
        check_repo = os.path.join(repo, work_root) if work_root else repo
        proc = subprocess.run(
            [sys.executable, CHECK, "--repo", check_repo, "scope"],
            capture_output=True,
            text=True,
        )
    finally:
        shutil.rmtree(repo, ignore_errors=True)
    output = proc.stdout + proc.stderr
    got = "PASS" if proc.returncode == 0 else "FAIL"
    missing = [code for code in case["codes"] if code not in output]
    ok = got == case["verdict"] and not missing
    return case, got, output, missing, ok


def main():
    rows = []
    mismatches = 0
    for name in sorted(os.listdir(FIXTURES)):
        case_dir = os.path.join(FIXTURES, name)
        if not os.path.isdir(case_dir):
            continue
        case, got, output, missing, ok = run_case(case_dir)
        if not ok:
            mismatches += 1
            print("MISMATCH DETAIL {}".format(name))
            print("  expected verdict: {} got: {}".format(case["verdict"], got))
            print("  expected codes: {} missing: {}".format(case["codes"], missing))
            print("  output:\n{}".format(output))
        codes = ",".join(case["codes"]) or "-"
        rows.append((name, got, case["verdict"], codes, "OK" if ok else "MISMATCH"))

    width = max(len(row[0]) for row in rows) if rows else 10
    print(
        "{:<{w}} | {:<4} | {:<4} | {:<4} | {}".format(
            "case", "got", "want", "code", "OK", w=width
        )
    )
    print("-" * (width + 24))
    for name, got, want, codes, status in rows:
        print(
            "{:<{w}} | {:<4} | {:<4} | {:<4} | {}".format(
                name, got, want, codes, status, w=width
            )
        )

    print("\n{}/{} fixtures OK".format(len(rows) - mismatches, len(rows)))
    return 1 if mismatches else 0


if __name__ == "__main__":
    sys.exit(main())

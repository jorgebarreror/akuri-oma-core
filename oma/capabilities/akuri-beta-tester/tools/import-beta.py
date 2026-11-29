#!/usr/bin/env python3
"""Import a beta run produced outside the repository into the project's durable layout.

A run can be executed by an agent whose workspace is read-only (its stateDir lives
in /tmp). The verdict is already decided by the exit code; this tool only moves the
evidence into `.akuri/work/beta/<RUN>/` and re-validates it there, so the run becomes
citable by project path instead of dying in a temporary directory.

Usage:
  python3 tools/import-beta.py <run-dir> --repo <repo> [--id BETA-001] [--seq 01]

Exit: 0 imported and valid, 1 invalid run or refused, 2 missing files.
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import shutil
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
CHECK = HERE / "check-beta.py"
EVIDENCE_GITIGNORE = "*.png\n*.jpg\n*.jpeg\n*.webp\n*.zip\n*.har\nraw/\n"


def validate(run_dir: Path) -> int:
    proc = subprocess.run([sys.executable, str(CHECK), str(run_dir)], capture_output=True, text=True)
    for line in (proc.stdout or proc.stderr).strip().splitlines():
        print(f"  {line}")
    return proc.returncode


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("run_dir", help="directorio del run (con beta-result.json)")
    parser.add_argument("--repo", required=True, help="raíz del repositorio destino")
    parser.add_argument("--id", default=None, help="id del run (por defecto, el de beta-result.json)")
    parser.add_argument("--seq", default="01", help="secuencia del run dentro del proyecto (01, 02, ...)")
    parser.add_argument(
        "--allow-stale",
        action="store_true",
        help="importa aunque el commit del run no sea el HEAD del repositorio (queda marcado)",
    )
    args = parser.parse_args()

    run_dir = Path(args.run_dir).resolve()
    repo = Path(args.repo).resolve()
    if not (run_dir / "beta-result.json").is_file():
        print(f"FAIL C00: {run_dir} no es un run de beta (falta beta-result.json)")
        return 2
    if not (repo / ".akuri").is_dir():
        print(f"FAIL C00: {repo} no es un proyecto Akuri (falta .akuri/)")
        return 2

    print("validando el run de origen")
    if validate(run_dir) != 0:
        print("FAIL C01: el run de origen no pasa check-beta; no se importa")
        return 1

    result = json.loads((run_dir / "beta-result.json").read_text(encoding="utf-8"))
    run_id = args.id or str(result.get("run") or "")
    if not run_id:
        print("FAIL C02: el run no declara id")
        return 1

    base = repo / ".akuri" / "work" / "beta" / run_id
    evidence = base / "evidence" / args.seq
    if evidence.exists():
        print(f"FAIL C03: {evidence} ya existe; usa otra secuencia o borra el run anterior")
        return 1

    head = subprocess.run(
        ["git", "-C", str(repo), "rev-parse", "HEAD"], capture_output=True, text=True
    )
    head_sha = head.stdout.strip() if head.returncode == 0 else ""
    run_commit = str(result.get("commit") or "")
    if head_sha and run_commit and not (
        head_sha.startswith(run_commit[:12]) or run_commit.startswith(head_sha[:12])
    ):
        if not args.allow_stale:
            print(
                f"FAIL C05: el run se hizo en {run_commit[:12]}, el repositorio está en "
                f"{head_sha[:12]}; usa --allow-stale si la diferencia es intencional"
            )
            return 1
        print(
            f"WARN W06: run de {run_commit[:12]} importado sobre {head_sha[:12]} "
            "(marcado como no vigente)"
        )

    finished = result.get("finishedAt") or dt.date.today().isoformat()
    date = str(finished)[:10]
    runs = base / "runs"
    runs.mkdir(parents=True, exist_ok=True)
    evidence.parent.mkdir(parents=True, exist_ok=True)
    shutil.copytree(run_dir, evidence)

    report = evidence / "BETA-RUN.md"
    if report.is_file():
        shutil.copy2(report, runs / f"{args.seq}-{date}.md")

    gitignore = base / "evidence" / ".gitignore"
    if not gitignore.is_file():
        gitignore.write_text(EVIDENCE_GITIGNORE, encoding="utf-8")

    print("validando el run importado")
    if validate(evidence) != 0:
        print("FAIL C04: el run importado no valida; revisa la copia")
        return 1

    verdict = result.get("verdict")
    print(f"PASS: {run_id} {verdict} importado en {evidence}")
    print(f"      informe: {runs / f'{args.seq}-{date}.md'}")
    print(f"      siguiente: git -C {repo} add .akuri/work/beta/{run_id} && git commit")
    return 0


if __name__ == "__main__":
    sys.exit(main())

#!/usr/bin/env python3
"""Build a construction context (A2): resolve the CONSTRUCTOR and INVOKE it.

Given an instance + artifact kind + a completed brief, it resolves the constructor
(the how-to's build script) and invokes it to construct the artifact in the instance's
target (A3 or a test dir). This is the final link: SELECT -> PLAN -> BUILD.

Usage:
    python3 tools/build-context.py --instance invesnetwork/frontend/invesnetwork-platform \\
        --target-kind page --brief brief.yaml [--action create|audit|fix] [--dry-run]

Exit: the constructor's exit (0 PASS / 1 FAIL); 2 intake incomplete; 3 unresolved.
"""

import argparse
import os
import re
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _packs import REPO, pack_dir  # noqa: E402
from _akuri import instance_file  # noqa: E402

QUESTIONS = {
    "where": "¿Dónde va? (proyecto/instancia)",
    "content": "¿Cuál es su contenido?",
    "examples": "¿Hay elementos similares de ejemplo, o es un elemento diferenciado?",
    "data": "¿Hay endpoints que suministren la información, o se construye con data de prueba?",
    "design_plan": "¿Hay un plan de diseño?",
    "visual_patterns": "¿Con qué patrones visuales?",
    "design_system": "¿Hay design system? ¿Cuál aplica a esta instancia?",
    "containers_sections": "¿Hay un plan para los contenedores y secciones?",
    "reusable": "¿Hay elementos reutilizables, o hay que hacer componentes específicos?",
    "testing": "¿Cómo se hacen los tests unitarios e integrales?",
    "page": "¿Nombre del artefacto (kebab-case)?",
    "layout": "¿En qué layout se embebe?",
    "route": "¿Cuál es su ruta?",
    "page_dir": "¿En qué carpeta se construye?",
}


def frontmatter(text):
    if not text.startswith("---\n"):
        return {}
    end = text.find("\n---", 4)
    return {} if end == -1 else {m.group(1): m.group(2).strip()
                                 for m in (re.match(r"^([A-Za-z0-9_-]+):\s*(.*)$", ln)
                                           for ln in text[4:end].splitlines()) if m}


def parse_list(raw):
    raw = raw.strip()
    if raw.startswith("[") and raw.endswith("]"):
        raw = raw[1:-1]
    return [x.strip() for x in re.split(r"[,\s]+", raw) if x.strip()]


def load_brief(path):
    out = {}
    for line in Path(path).read_text(encoding="utf-8").splitlines():
        m = re.match(r"^\s*([A-Za-z_]+):\s*(.*)$", line)
        if m and m.group(1).lower() not in ("page_brief",):
            out[m.group(1).lower()] = m.group(2).strip().strip('"').strip("'")
    return out


def instance_row(instance_id):
    parts = instance_id.split("/")
    if len(parts) != 3:
        return None
    project, layer, stem = parts
    path = instance_file(project, layer, stem)
    if path is None:
        return None
    f = frontmatter(path.read_text(encoding="utf-8"))
    return {"technology": f.get("technology"), "target": f.get("path")}


def find_constructor(technology, target_kind):
    pattern = re.compile(rf"create-{re.escape(target_kind)}")
    for barrel in sorted(pack_dir(technology).glob("*/how-to/barrel.yaml")):
        lines = barrel.read_text(encoding="utf-8").splitlines()
        for i, ln in enumerate(lines):
            if pattern.search(ln) and ln.rstrip().endswith(":"):
                build = None
                for l2 in lines[i + 1:i + 4]:
                    m = re.match(r"\s+build:\s*(\S+)", l2)
                    if m:
                        build = (barrel.parent / m.group(1)).resolve()
                return barrel.parent.parent, build
    return None, None


def main() -> int:
    ap = argparse.ArgumentParser(description="Resolve the constructor and build the artifact.")
    ap.add_argument("--instance", required=True)
    ap.add_argument("--target-kind", default="page")
    ap.add_argument("--brief", required=True)
    ap.add_argument("--action", default="create", choices=["create", "audit", "fix"])
    ap.add_argument("--technology")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    brief = load_brief(args.brief)
    missing = [k for k in QUESTIONS if not brief.get(k)]
    if missing:
        print("SOCRATIC: intake incomplete — answer these before building:")
        for k in missing:
            print(f"  - {k}: {QUESTIONS[k]}")
        return 2

    row = instance_row(args.instance)
    if not row:
        print(f"FAIL: instance not found: {args.instance}")
        return 3
    tech = args.technology or row["technology"]

    module, build = find_constructor(tech, args.target_kind)
    if not build or not build.exists():
        print(f"FAIL: no create-{args.target_kind} constructor found for {tech}")
        return 3

    page_dir = brief["page_dir"]
    if not Path(page_dir).is_absolute():
        page_dir = str((REPO.parent / page_dir))  # relative to the repo parent (A3 lives beside A2)
    argv = [str(build), "--page-dir", page_dir, "--page", brief["page"],
            "--layout", brief["layout"], "--route", brief["route"], "--action", args.action]

    ts_node = module / "node_modules" / ".bin" / "ts-node"
    runner = [str(ts_node)] if ts_node.exists() else ["npx", "ts-node"]
    cmd = runner + argv
    if args.dry_run:
        print("DRY-RUN:", " ".join(cmd))
        return 0
    proc = subprocess.run(cmd, cwd=str(build.parent), capture_output=True, text=True, timeout=120)
    out = (proc.stdout + proc.stderr).strip()
    print(out)
    print(f"[build-context] constructor={build.relative_to(REPO)} action={args.action} exit={proc.returncode}")
    return proc.returncode


if __name__ == "__main__":
    sys.exit(main())

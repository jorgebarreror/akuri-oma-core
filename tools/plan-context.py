#!/usr/bin/env python3
"""Plan a construction context (A2).

From a Socratic intake (a brief) + an instance, it resolves the PANORAMA — the set of
NORMS, RULES, PROCEDURES and PATTERNS that will be used — and emits a SELF-CONTAINED
context that HEADS the construction, before any code touches A3:

  <out>.md           the panorama (BRIEF + GOVERNING SET) — the head of the context
  <out>.pseudo       the guarantee: INVOKE --rule=... for the RULESET
  <out>.barrel.yaml  the barrel mapping each rule to its gate

If the brief is incomplete, it prints the Socratic questions still unanswered and stops.

Usage:
    python3 tools/plan-context.py --instance invesnetwork/frontend/invesnetwork-platform \
        --target-kind page --brief brief.yaml --out /tmp/context

Exit: 0 planned; 2 intake incomplete; 1 unresolved.
"""

import argparse
import os
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _akuri import instance_file  # noqa: E402
from _packs import REPO, PackResolutionError, pack_chain, pack_dir, search_dirs  # noqa: E402

QUESTIONS = {
    "where": "¿Dónde va? (proyecto/instancia, p. ej. invesnetwork/frontend/invesnetwork-platform)",
    "content": "¿Cuál es su contenido?",
    "examples": "¿Hay elementos similares de ejemplo, o es un elemento diferenciado?",
    "data": "¿Hay endpoints que suministren la información, o se construye con data de prueba?",
    "design_plan": "¿Hay un plan de diseño?",
    "visual_patterns": "¿Con qué patrones visuales?",
    "design_system": "¿Hay design system? ¿Cuál aplica a esta instancia?",
    "containers_sections": "¿Hay un plan para los contenedores y secciones?",
    "reusable": "¿Hay elementos reutilizables, o hay que hacer componentes específicos?",
    "testing": "¿Cómo se hacen los tests unitarios e integrales?",
}


def frontmatter(text):
    if not text.startswith("---\n"):
        return {}
    end = text.find("\n---", 4)
    if end == -1:
        return {}
    out = {}
    for line in text[4:end].splitlines():
        m = re.match(r"^([A-Za-z0-9_-]+):\s*(.*)$", line)
        if m:
            out[m.group(1)] = m.group(2).strip()
    return out


def parse_list(raw):
    raw = raw.strip()
    if raw.startswith("[") and raw.endswith("]"):
        raw = raw[1:-1]
    return [x.strip() for x in re.split(r"[,\s]+", raw) if x.strip()]


def load_brief(path):
    out = {}
    for line in Path(path).read_text(encoding="utf-8").splitlines():
        m = re.match(r"^\s*([A-Za-z_]+):\s*(.*)$", line)
        if m:
            k, v = m.group(1).lower(), m.group(2).strip().strip('"').strip("'")
            if k == "page" or k == "brief":
                continue
            out[k] = v
    return out


def instance_row(instance_id):
    parts = instance_id.split("/")
    if len(parts) != 3:
        return None
    project, layer, stem = parts
    path = instance_file(project, layer, stem)
    if not path:
        return None
    f = frontmatter(path.read_text(encoding="utf-8"))
    return {"project": project, "layer": layer, "technology": f.get("technology"),
            "path": f.get("path"), "ruleset": parse_list(f.get("ruleset", "")),
            "repo_location": f.get("repo-location")}


def rules_of_ruleset(rid):
    for base in search_dirs():
      for p in base.glob(f"**/rulesets/{rid}.ruleset.md"):
        if "node_modules" in p.parts:
            continue
        return parse_list(frontmatter(p.read_text(encoding="utf-8")).get("rules", ""))
    return []


def find_constructor(packs, target_kind):
    pattern = re.compile(rf"create-{re.escape(target_kind)}")
    for pack in packs:
      for barrel in sorted(pack.glob("*/how-to/barrel.yaml")):
        lines = barrel.read_text(encoding="utf-8").splitlines()
        for i, ln in enumerate(lines):
            if pattern.search(ln) and ln.rstrip().endswith(":"):
                doc = build = None
                for l2 in lines[i + 1:i + 4]:
                    m = re.match(r"\s+doc:\s*(\S+)", l2)
                    if m:
                        doc = (barrel.parent / m.group(1)).resolve()
                    m = re.match(r"\s+build:\s*(\S+)", l2)
                    if m:
                        build = (barrel.parent / m.group(1)).resolve()
                return barrel.parent.parent, doc, build
    return None, None, None


def find_patterns(packs):
    out = []
    for pack in packs:
        for d in sorted(pack.glob("*pattern*")):
            if d.is_dir():
                for p in sorted(d.rglob("*.md")):
                    if p.name != "README.md":
                        out.append(os.path.relpath(p, REPO))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Plan a construction panorama from a Socratic intake.")
    ap.add_argument("--instance", required=True)
    ap.add_argument("--target-kind", default="page")
    ap.add_argument("--brief", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--action", default="create", choices=["create", "audit", "fix"])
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
        return 1
    tech = row["technology"] or (brief.get("where", "").split("/")[0])

    # resolve the governing set
    rules = []
    for rid in row["ruleset"]:
        rules += rules_of_ruleset(rid)
    seen, ordered = set(), []
    for r in rules:
        if r not in seen:
            seen.add(r)
            ordered.append(r)
    try:
        packs = pack_chain(tech, project=row["project"], require_declared=True)
    except PackResolutionError as exc:
        print(f"FAIL: {exc}")
        return 1
    module, ctor_doc, ctor_build = find_constructor(packs, args.target_kind)
    patterns = find_patterns(packs)

    base = Path(args.out)
    md = base.with_suffix(".md")
    pseudo = base.with_suffix(".pseudo")
    barrel = base.with_suffix(".barrel.yaml")

    # ---- the panorama (the head of the context) ----
    lines = [
        f"# Context — {args.action} {args.target_kind}",
        "",
        "## BRIEF (scoped intake)",
    ]
    for k in QUESTIONS:
        lines.append(f"- **{k}**: {brief[k]}")
    lines += ["", "## GOVERNING SET", "",
              "### NORMAS (A1)",
              "- probabilistic proposes · deterministic guarantees (rule 9)",
              "- document always; each concern at its own gate", "",
              "### REGLAS (A2) — the RULESET",
              f"- instance: `{args.instance}`  → target: `{row['path']}`"]
    for r in ordered:
        lines.append(f"- rule `{r}`")
    if not ordered:
        lines.append("- (no ruleset declared for this instance)")
    lines += ["", "### PROCEDIMIENTO (how-to — the constructor)"]
    if ctor_doc:
        lines.append(f"- how-to: `{os.path.relpath(ctor_doc, REPO)}`")
        if ctor_build:
            lines.append(f"- build:  `{os.path.relpath(ctor_build, REPO)}`")
    else:
        lines.append(f"- (no `create-{args.target_kind}` how-to found for {tech})")
    lines += ["", "### PATRONES"]
    lines += [f"- `{p}`" for p in patterns] or ["- (none)"]
    lines += ["", "### DESIGN SYSTEM", f"- {brief['design_system']}", "",
              "### CONTENEDORES / SECCIONES", f"- {brief['containers_sections']}", "",
              "### REUTILIZABLES", f"- {brief['reusable']}", "",
              "### TESTS", f"- {brief['testing']}", "",
              "### TOOLS / GATES (del módulo)"]
    if module:
        tools = sorted(os.path.relpath(p, REPO) for p in (module / "tools").rglob("*.ts"))
        lines += [f"- `{t}`" for t in tools[:20]] or ["- (none)"]
    else:
        lines.append("- (none)")
    md.write_text("\n".join(lines) + "\n", encoding="utf-8")

    # ---- the guarantee (rules applied by the engine) ----
    if ordered:
        pseudo.write_text("\n".join(
            f"INVOKE --rule={r} --action={args.action} --path=${{target}}" for r in ordered) + "\n",
            encoding="utf-8")
        b = ["---", "schemaVersion: 1", "barrel: context", "tools:"]
        for r in ordered:
            found = None
            for base in search_dirs():
                for p in base.glob(f"**/{r}.md"):
                    if "node_modules" in p.parts:
                        continue
                    f = frontmatter(p.read_text(encoding="utf-8"))
                    if f.get("doc-type") == "RULE" and f.get("gate"):
                        found = (p.parent / f["gate"]).resolve()
                        break
                if found:
                    break
            if found:
                b += [f"  {r}:", f"    path: {found}", "    runtime: python3"]
        b.append("rules:")
        for r in ordered:
            b += [f"  {r}:", f"    gate: {r}", "    actions: [create, audit, fix]"]
        b.append("---")
        barrel.write_text("\n".join(b) + "\n", encoding="utf-8")

    print(f"PASS: planned {md.name} + {pseudo.name if ordered else '(no rules)'} ({len(ordered)} rules, "
          f"constructor={'yes' if ctor_doc else 'no'})")
    return 0


if __name__ == "__main__":
    sys.exit(main())

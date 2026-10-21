#!/usr/bin/env python3
"""DETERMINISTIC GATE: check-page-spec — is a page-spec COMPLETE and consistent?

A page-spec (YAML `*.spec.yaml`, or Markdown `*.spec.md`) must declare every field the
Akuri-OMA Angular page needs, so the constructor (angular-akuri-oma-page) and the audit
(angular-page ruleset) never infer. Technology-scoped, project-independent.

Usage:
    python3 tools/check-page-spec.py --path <file.spec.yaml | file.spec.md | dir>
    python3 tools/check-page-spec.py --path <dir> --json

Exit: 0 PASS (every spec valid); 1 FAIL; 2 invalid entry condition (path/vocab missing).
"""
import argparse
import json
import sys
from pathlib import Path

try:
    import yaml
except Exception:  # pragma: no cover
    yaml = None

SURFACES = {"PUBLIC", "AUTH", "APP", "ORG", "PLATFORM", "OPS", "MOBILE"}
VL = {"VL1", "VL2", "VL3", "VL4"}
FL = {"FL0", "FL1", "FL2", "FL3", "FL4"}
REQUIRED_TOP = ["schemaVersion", "kind", "identity", "classification", "access", "structure", "logic",
                "lifecycle", "requests", "models", "errors", "behavior", "architectural_block",
                "descriptor", "gates", "acceptance"]
IDENTITY = ["id", "name", "surface", "module", "route", "layout", "page_type"]
CLASSIF = ["viewLevel", "functionLevel"]
STRUCT = ["spine"]
LIFECYCLE = ["load", "moments", "onExit"]
DESCRIPTOR = ["page", "route", "ui", "logic", "seo", "ai", "lifecycle"]
ARCH = ["page", "route", "view", "function", "spine"]
CORE_GATES = {"page-descriptor-declared", "page-architecture-declared", "page-conformance-declared",
              "business-layer-structure", "state-contract-required", "no-http-client-in-page"}


def errs_for_data(d: dict) -> list[str]:
    e = []
    for k in REQUIRED_TOP:
        if k not in d:
            e.append(f"missing top-level key: {k}")
    ident = d.get("identity") or {}
    for k in IDENTITY:
        if not ident.get(k):
            e.append(f"identity.{k} missing")
    if ident.get("surface") and ident["surface"] not in SURFACES:
        e.append(f"identity.surface invalid: {ident['surface']}")
    cls = d.get("classification") or {}
    if cls.get("viewLevel") not in VL:
        e.append("classification.viewLevel must be VL1..VL4")
    if cls.get("functionLevel") not in FL:
        e.append("classification.functionLevel must be FL0..FL4")
    for k in STRUCT:
        if not (d.get("structure") or {}).get(k):
            e.append(f"structure.{k} missing")
    lc = d.get("lifecycle") or {}
    for k in LIFECYCLE:
        if k not in lc:
            e.append(f"lifecycle.{k} missing")
    moments = lc.get("moments") or {}
    for m in ("M1_open", "M2_interact", "M3_close"):
        if not moments.get(m):
            e.append(f"lifecycle.moments.{m} missing")
    if not isinstance(d.get("requests"), list) or not d["requests"]:
        e.append("requests must be a non-empty list")
    else:
        for i, r in enumerate(d["requests"]):
            for k in ("purpose", "method", "endpoint", "errors"):
                if k not in r:
                    e.append(f"requests[{i}].{k} missing")
    if not isinstance(d.get("models"), list) or not d["models"]:
        e.append("models must be a non-empty list")
    errs = d.get("errors") or []
    if not isinstance(errs, list) or len(errs) < 3:
        e.append("errors must enumerate at least 3 scenarios (unauthenticated/forbidden/validation/...)")
    desc = d.get("descriptor") or {}
    for k in DESCRIPTOR:
        if k not in desc:
            e.append(f"descriptor.{k} missing")
    arch = d.get("architectural_block") or {}
    for k in ARCH:
        if not arch.get(k):
            e.append(f"architectural_block.{k} missing")
    gates = set(d.get("gates") or [])
    missing_gates = CORE_GATES - gates
    if missing_gates:
        e.append("gates missing: " + ", ".join(sorted(missing_gates)))
    if not isinstance(d.get("acceptance"), list) or not d["acceptance"]:
        e.append("acceptance must be a non-empty list")
    return e


def errs_for_md(text: str) -> list[str]:
    """Markdown page-spec: required frontmatter keys, sections and markers (template v2)."""
    e = []
    need_fm = ["pg_id", "name", "surface", "route", "module", "viewLevel", "functionLevel", "pageType"]
    head = text.split("---", 2)
    fm = head[1] if len(head) >= 3 else ""
    for k in need_fm:
        if not __import__("re").search(rf"^{k}\s*:", fm, __import__("re").M):
            e.append(f"frontmatter missing: {k}")
    sections = ["Purpose", "OMA classification", "Actors & access", "Entry points", "Visual structure",
                "Logic layer", "Lifecycle", "Requests", "Data models", "Behavior", "Error management",
                "States", "Descriptor", "Architecture block", "Acceptance criteria"]
    for s in sections:
        if s.lower() not in text.lower():
            e.append(f"section missing: {s}")
    if "pageMetadata.set(" not in text:
        e.append("descriptor missing: pageMetadata.set(")
    if "@akuri-page" not in text:
        e.append("architecture block missing: @akuri-page")
    return e


def validate(path: Path):
    if path.suffix in (".yaml", ".yml"):
        if yaml is None:
            return [f"PyYAML not available to parse {path.name}"]
        try:
            data = yaml.safe_load(path.read_text(encoding="utf-8")) or {}
        except Exception as ex:
            return [f"YAML parse error: {ex}"]
        return errs_for_data(data)
    return errs_for_md(path.read_text(encoding="utf-8"))


def main() -> int:
    ap = argparse.ArgumentParser(description="Validate a page-spec (complete + consistent).")
    ap.add_argument("--path", required=True)
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()
    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 2
    specs = [root] if root.is_file() else sorted(
        [p for p in root.rglob("*") if p.name.endswith(".spec.yaml") or p.name.endswith(".spec.yml")
         or p.name.endswith(".spec.md") and "node_modules" not in p.parts])
    if not specs:
        print("PASS: no page-spec found (nothing to validate)")
        return 0
    report = []
    fails = 0
    for s in specs:
        e = validate(s)
        report.append({"spec": str(s), "pass": not e, "errors": e})
        fails += 1 if e else 0
    if args.json:
        print(json.dumps({"total": len(specs), "fail": fails, "report": report}, indent=2))
    else:
        for r in report:
            if r["pass"]:
                print(f"PASS: {r['spec']}")
            else:
                for e in r["errors"]:
                    print(f"FAIL: {r['spec']}: {e}")
    return 0 if fails == 0 else 1


if __name__ == "__main__":
    sys.exit(main())

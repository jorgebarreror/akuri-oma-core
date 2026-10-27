#!/usr/bin/env python3
"""GATE for rule: page-spec-declared (Angular / Akuri-OMA).

Every Angular page declares a COMPLETE page-spec BEFORE it is built, so the constructor
and the audit never infer. A page-spec is YAML (`*.spec.yaml`) or Markdown (`*.spec.md`).

- --action=audit : FAIL on every page-spec missing a required block.
- --action=create/fix : scaffold a template spec when a directory is given; never
  overwrites an authored spec.

Usage: python3 check-page-spec-declared.py [--action create|audit|fix] --path <file|dir>
Exit: 0 PASS; 1 FAIL; 2 invalid entry condition.
"""
import argparse
import re
import sys
from pathlib import Path

REQUIRED_BLOCKS = ["identity", "classification", "access", "structure", "logic", "lifecycle",
                   "requests", "models", "errors", "behavior", "architectural_block", "descriptor",
                   "gates", "acceptance"]
MD_MARKERS = ["pageMetadata.set(", "@akuri-page"]
MD_SECTIONS = ["purpose", "classification", "logic layer", "lifecycle", "requests", "data models",
               "error management", "descriptor", "architecture block", "acceptance"]

TEMPLATE = """# page-spec (scaffold) — fill every block, then re-run the gate.
schemaVersion: 1
kind: page-spec
identity: { id: NEW, name: "", slug: "", surface: APP, product: "", module: "", route: "", layout: none, page_type: detail, phase: P1, mvp: true, source: "" }
classification: { viewLevel: VL2, functionLevel: FL1, rationale: "" }
access: { roles: [], guard: session, entitlement: none, tenant_scope: none }
structure: { spine: "page → area(body) → section*", containers: [page, area], rows: [], sections: [], fields: [], integrators: [] }
logic: { contract: "", state: "", data: "", mock: null, models: [], services: [], components: [], formValidation: [], signals: [], actions: [] }
lifecycle: { load: none, moments: { M1_open: "", M2_interact: "", M3_close: teardown, M4_resume: null }, snapshot: [], onExit: teardown }
requests: []
models: []
errors: []
behavior: { on_load: "", on_operation: "", on_success: "", on_cancel: "" }
architectural_block: { page: "", route: "", layout: none, view: "", function: "", spine: "page → area(body) → section*", sections: [], logic: "", lifecycle: "" }
descriptor: { page: "", route: "", layout: none, module: "", ui: { containers: [page, area], rows: [], sections: [], fields: [] }, logic: { dataModels: [], services: [], components: [], formValidation: [] }, seo: { title: "", description: "", canonical: "", robots: "noindex,nofollow", openGraph: {} }, ai: { summary: "", entities: [], capabilities: [], actions: [], sources: [] }, lifecycle: { load: none, snapshot: [], onExit: teardown } }
gates: [page-descriptor-declared, page-architecture-declared, page-conformance-declared, page-container-single, container-kind-declared, area-role-named, business-layer-structure, state-contract-required, mock-switch-isolated, logic-no-design-import, no-http-client-in-page, component-file-suffix, component-filename-kebab-case, ds-tokens-only, no-raw-img]
acceptance: []
open_questions: []
"""


def find_specs(root: Path):
    if root.is_file():
        return [root]
    return sorted(p for p in root.rglob("*")
                  if (p.name.endswith(".spec.yaml") or p.name.endswith(".spec.yml")
                      or p.name.endswith(".spec.md"))
                  and "node_modules" not in p.parts)


def audit_spec(path: Path):
    text = path.read_text(encoding="utf-8", errors="ignore")
    missing = []
    if path.suffix in (".yaml", ".yml"):
        for b in REQUIRED_BLOCKS:
            if not re.search(rf"^{b}\s*:", text, re.MULTILINE):
                missing.append(f"block missing: {b}")
        if not re.search(r"^kind\s*:\s*page-spec", text, re.MULTILINE):
            missing.append("kind != page-spec")
    else:
        for m in MD_MARKERS:
            if m not in text:
                missing.append(f"marker missing: {m}")
        low = text.lower()
        for s in MD_SECTIONS:
            if s not in low:
                missing.append(f"section missing: {s}")
    return missing


def main() -> int:
    ap = argparse.ArgumentParser(description="Every page declares a complete page-spec.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 2

    if args.action in ("create", "fix"):
        target = root if root.is_dir() else root
        if root.is_dir():
            target = root / "page.spec.yaml"
        if not target.exists():
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text(TEMPLATE, encoding="utf-8")
            print(f"WROTE: {target}")
        else:
            print(f"SKIP (exists): {target}")

    specs = find_specs(root)
    if not specs:
        print("PASS: no page-spec found (nothing to audit)")
        return 0
    fails = 0
    for s in specs:
        missing = audit_spec(s)
        if missing:
            fails += 1
            for m in missing:
                print(f"FAIL: {s}: {m}")
        else:
            print(f"PASS: {s}")
    return 0 if fails == 0 else 1


if __name__ == "__main__":
    sys.exit(main())

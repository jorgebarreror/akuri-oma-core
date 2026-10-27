#!/usr/bin/env python3
"""align-state-contracts.py (v2) — generate the state CONTRACT robustly.
- properties  -> `abstract readonly x: Signal<unknown>;`  (Signal is covariant: always assignable,
                 no type imports needed, so no TS2304/TS2416).
- methods     -> exact signature copied from the state.
- imports     -> the state's RELATIVE/alias imports are copied so method types resolve.
Contract name = state class with `Service`->`Contract`. The service is made to `extends` it."""
import pathlib
import re
import sys

MODULE = pathlib.Path(sys.argv[1])

for state in sorted(MODULE.rglob("business/state/*.state.service.ts")):
    stem = state.name[: -len(".state.service.ts")]
    text = state.read_text()
    if re.search(r"\b(?:extends|implements)\s+\w+Contract\b", text) and re.search(r"from '\.\./contracts/", text):
        print(f"skip (already has a seam): {stem}")
        continue
    m = re.search(r"^export class (\w+)", text, re.M)
    if not m:
        continue
    state_cls = m.group(1)
    contract_cls = state_cls[: -len("Service")] + "Contract" if state_cls.endswith("Service") else state_cls + "Contract"
    contract_file = state.parent.parent / "contracts" / f"{stem}.state.contract.ts"

    props = []
    for g in re.finditer(r"^  readonly ([a-zA-Z0-9]+) = this\._([a-zA-Z0-9]+)\.asReadonly\(\);\s*$", text, re.M):
        props.append(g.group(1))
    for g in re.finditer(r"^  readonly ([a-zA-Z0-9]+) = signal<[^>]*>\(.*?\)\.asReadonly\(\);\s*$", text, re.M):
        props.append(g.group(1))
    for g in re.finditer(r"^  readonly ([a-zA-Z0-9]+) = signal<[^>]*>\(.*?\)\.asReadonly\(\);", text, re.M):
        props.append(g.group(1))
    for g in re.finditer(r"^  readonly ([a-zA-Z0-9]+) = computed\(", text, re.M):
        props.append(g.group(1))
    seen = set()
    props = [p for p in props if not (p in seen or seen.add(p))]

    methods = []
    for g in re.finditer(r"^  (?:public )?([a-zA-Z][a-zA-Z0-9]*)\(([^)]*)\)\s*:\s*([^{\n]+)\{", text, re.M):
        if g.group(1) == "constructor":
            continue
        methods.append(f"  abstract {g.group(1)}({g.group(2).strip()}): {g.group(3).strip()};")

    imports = []
    for g in re.finditer(r"^import\b[\s\S]*?;", text, re.M):
        stmt = g.group(0).strip()
        if "@angular/" in stmt or "../contracts/" in stmt or "design" in stmt.split(" from ")[-1]:
            continue
        imports.append(" ".join(stmt.split()))

    out = ["import { Signal } from '@angular/core';\n"]
    for imp in dict.fromkeys(imports):
        out.append(imp + "\n")
    out.append("\n/** The SEAM (ports & adapters): the view depends on THIS contract, not on the state service. */\n")
    out.append(f"export abstract class {contract_cls} {{\n")
    out += [f"  abstract readonly {p}: Signal<unknown>;\n" for p in props]
    if methods:
        out.append("\n" + "\n".join(methods) + "\n")
    out.append("}\n")
    contract_file.parent.mkdir(parents=True, exist_ok=True)
    contract_file.write_text("".join(out))

    lines = text.splitlines()
    if f"from '../contracts/{stem}.state.contract'" not in text:
        last = max(i for i, l in enumerate(lines)
                   if re.search(r"from\s+['\"][^'\"]+['\"];\s*$", l) or re.match(r"^import\b.*;\s*$", l))
        lines.insert(last + 1, f"import {{ {contract_cls} }} from '../contracts/{stem}.state.contract';")
    text = "\n".join(lines) + "\n"
    text = re.sub(rf"^export class {state_cls}(?!\s+extends)\b", f"export class {state_cls} extends {contract_cls}", text, count=1, flags=re.M)
    if not re.search(r"\bsuper\(\)\s*;", text):
        text = re.sub(r"(constructor\([^)]*\)\s*\{)", r"\1\n    super();", text, count=1)
    state.write_text(text)
    print(f"contract {stem}: {state_cls} extends {contract_cls} ({len(props)} props, {len(methods)} methods)")

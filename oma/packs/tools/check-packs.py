#!/usr/bin/env python3
"""Gate K01-K15 for the akuri-packs contract (PACK-CONTRACT.md).

K01  manifest is a single YAML document
K02  required keys present
K03  no keys outside the closed list
K04  pack id kebab-case, unique, not generic
K05  coherence with the packs.yaml catalogue
K06  barrel is YAML with tools/rules/rulesets
K07  every barrel path resolves
K08  every rule declares a resolvable gate
K09  rulesets reference existing rules
K10  kind-specific directory core
K11  findability (WARN; fails with --strict)
K12  duplicated rule-id across packs
K13  every `basis` resolves to an existing file (relative to packs root)
K14  methodology checkers use no technology markers (WARN unless --strict)
K15  every gate is referenced by a fixture in its pack (always WARN)

Usage: python3 tools/check-packs.py [--root DIR] [--json] [--strict]
Exit:  0 PASS ; 1 FAIL (K11 only fails with --strict; K15 never fails)
"""

import argparse
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

try:
    import yaml
except ImportError:
    print("FAIL check-packs\nK00 -: PyYAML is required (pip install pyyaml)", file=sys.stderr)
    sys.exit(1)

SKIP_DIRS = {"node_modules", ".git", "examples", "dist", "build", "__pycache__", ".venv"}
REQUIRED = ["schemaVersion", "pack", "technology", "family", "version", "kind", "description", "barrel"]
OPTIONAL = {"rulesets", "patterns", "constructors", "troubleshooting", "mcp",
            "design-language", "rules-engine", "product-version", "language-version",
            "aliases", "variant", "exclusive", "includes", "selectable", "drift"}
BLACKLIST = {"design", "documentation", "methodologies", "next", "data", "general"}
PACK_ID = re.compile(r"^[a-z][a-z0-9]*(-[a-z0-9]+)*$")
MD_LINK = re.compile(r"[A-Za-z0-9_./-]+\.md")
KIND_DIRS = {
    "technology": ["rules", "rulesets"],
    "language": ["rules", "rulesets"],
    "documentation": ["01-language", "rules", "rulesets", "tools"],
}
MD_CAP = 80
GATE_FILE = re.compile(r"^(?:check|build)-.*\.py$")


class Result:
    def __init__(self):
        self.rows = []

    def add(self, code, where, detail, warn=False):
        self.rows.append({"code": code, "where": str(where), "detail": detail, "warn": warn})

    def fails(self):
        return [r for r in self.rows if not r["warn"]]


def skipped(rel: Path):
    return any(part in SKIP_DIRS for part in rel.parts)


def rel_to(path: Path, root: Path):
    try:
        return path.relative_to(root).as_posix()
    except ValueError:
        return path.as_posix()


def load_yaml_docs(path: Path):
    try:
        text = path.read_text(encoding="utf-8")
    except OSError as exc:
        return None, [f"cannot read: {exc}"]
    try:
        return text, list(yaml.safe_load_all(text))
    except yaml.YAMLError as exc:
        return text, exc


def first_doc(docs):
    if isinstance(docs, Exception):
        return None
    for doc in docs:
        if doc is not None:
            return doc
    return None


def frontmatter(path: Path):
    try:
        text = path.read_text(encoding="utf-8")
    except OSError:
        return None, None
    if not text.startswith("---"):
        return text, None
    parts = text.split("---", 2)
    if len(parts) < 3:
        return text, None
    try:
        data = yaml.safe_load(parts[1])
    except yaml.YAMLError:
        return text, False
    return text, data if isinstance(data, dict) else {}


def discover(root: Path):
    seen, packs = set(), []
    for pattern in ("*/pack.yaml", "**/pack.yaml"):
        for path in sorted(root.glob(pattern)):
            rel = path.relative_to(root)
            if skipped(rel) or path in seen:
                continue
            seen.add(path)
            packs.append(path.parent)
    return sorted(packs, key=lambda p: p.as_posix())


def rule_index(pack: Path):
    ids, docs = set(), []
    for md in sorted(pack.glob("**/rules/**/*.md")):
        if skipped(md.relative_to(pack)):
            continue
        docs.append(md)
        ids.add(md.parent.name)
    return ids, docs


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=str(Path(__file__).resolve().parent.parent))
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--strict", action="store_true")
    ap.add_argument("--fix-index", action="store_true",
                    help="write/refresh <pack>/INDEX.md with every .md of the pack")
    args = ap.parse_args()
    root = Path(args.root).resolve()
    res = Result()

    if args.fix_index:
        for pack in discover(root):
            rel = rel_to(pack, root)
            docs = [p.relative_to(pack).as_posix()
                    for p in sorted(pack.rglob("*.md"))
                    if not skipped(p.relative_to(pack)) and p.name != "INDEX.md"]
            lines = [f"# Index — {rel}/", ""]
            lines += [f"- {doc}" for doc in docs]
            (pack / "INDEX.md").write_text("\n".join(lines) + "\n", encoding="utf-8")

    manifests, barrel_text = {}, {}
    rule_ids_by_pack, rule_docs = {}, {}
    ruleset_refs = []

    for pack in discover(root):
        rel = rel_to(pack, root)
        manifest_path = pack / "pack.yaml"
        text, docs = load_yaml_docs(manifest_path)

        if isinstance(docs, Exception):
            res.add("K01", rel, f"pack.yaml is not YAML: {str(docs).splitlines()[0]}")
            continue
        if docs is None:
            res.add("K01", rel, "pack.yaml cannot be read")
            continue
        if len(docs) != 1:
            res.add("K01", rel, f"pack.yaml holds {len(docs)} YAML documents (expected 1)")
        manifest = first_doc(docs)
        if not isinstance(manifest, dict):
            res.add("K01", rel, "pack.yaml does not hold a YAML mapping")
            continue
        manifests[rel] = manifest

        missing = [k for k in REQUIRED if k not in manifest]
        if missing:
            res.add("K02", rel, "missing required keys: " + ", ".join(missing))
        extra = [k for k in manifest
                 if k not in REQUIRED and k not in OPTIONAL and not k.startswith("constructor-")]
        if extra:
            res.add("K03", rel, "keys outside the closed list: " + ", ".join(sorted(extra)))

        ids, docs_ = rule_index(pack)
        rule_ids_by_pack[rel] = ids
        rule_docs[rel] = docs_

        barrel_name = str(manifest.get("barrel", "barrel.yaml"))
        barrel_path = pack / barrel_name
        if not barrel_path.is_file():
            res.add("K06", rel, f"declared barrel '{barrel_name}' does not exist")
        else:
            btext, bdocs = load_yaml_docs(barrel_path)
            barrel_text[rel] = btext or ""
            if isinstance(bdocs, Exception):
                res.add("K06", rel, f"barrel '{barrel_name}' is not YAML: {str(bdocs).splitlines()[0]}")
            else:
                barrel = first_doc(bdocs)
                if not isinstance(barrel, dict):
                    res.add("K06", rel, f"barrel '{barrel_name}' is not a YAML mapping")
                else:
                    if not any(k in barrel for k in ("tools", "rules", "rulesets")):
                        res.add("K06", rel, "barrel exposes none of tools/rules/rulesets")
                    for section in ("tools", "rules", "rulesets"):
                        entries = barrel.get(section)
                        if not entries:
                            continue
                        if not isinstance(entries, dict):
                            res.add("K07", rel, f"barrel {section} is not a mapping")
                            continue
                        for key, value in entries.items():
                            path = value.get("path") if isinstance(value, dict) else value
                            if not isinstance(path, str) or not path.endswith((".py", ".md", ".yaml", ".yml", ".json", ".sh")):
                                continue
                            if not (pack / path).exists():
                                res.add("K07", rel, f"barrel {section}.{key} path not found: {path}")

        for md in docs_:
            mrel = rel_to(md, root)
            _, fm = frontmatter(md)
            if fm is False:
                res.add("K08", mrel, "unparseable YAML frontmatter")
                continue
            if not isinstance(fm, dict) or "gate" not in fm:
                res.add("K08", mrel, "rule doc declares no gate:")
                continue
            gate = fm["gate"]
            if not isinstance(gate, str) or not gate.strip():
                res.add("K08", mrel, "empty gate:")
                continue
            candidates = [md.parent / gate, pack / gate]
            if not any(c.exists() for c in candidates):
                res.add("K08", mrel, f"gate does not resolve: {gate}")

        for rs in sorted(pack.glob("**/rulesets/**/*.md")):
            if skipped(rs.relative_to(pack)):
                continue
            ruleset_refs.append((rel, rs))

        kind = manifest.get("kind")
        if kind in KIND_DIRS:
            for d in KIND_DIRS[kind]:
                if not (pack / d).is_dir():
                    res.add("K10", rel, f"kind '{kind}' requires directory '{d}/'")
        elif kind == "methodology":
            if not (pack / "rules").is_dir() and not (pack / "constructors").is_dir():
                catalog = manifest.get("patterns")
                declared = [catalog] if isinstance(catalog, str) and (pack / catalog).is_dir() else []
                if not declared:
                    declared = [p.name for p in pack.iterdir()
                                if p.is_dir() and p.name.endswith("-patterns") and not skipped(Path(p.name))]
                if not declared:
                    res.add("K10", rel, "methodology needs rules/, constructors/ or a declared pattern catalog")

    by_id = defaultdict(list)
    for rel, manifest in manifests.items():
        pid = manifest.get("pack")
        if not isinstance(pid, str):
            continue
        if not PACK_ID.match(pid):
            res.add("K04", rel, f"pack id '{pid}' is not kebab-case")
        if pid in BLACKLIST:
            res.add("K04", rel, f"pack id '{pid}' is a generic id (rename only if it misleads)",
                    warn=True)
        by_id[pid].append(rel)
    for pid, owners in by_id.items():
        if len(owners) > 1:
            res.add("K04", ", ".join(owners), f"pack id '{pid}' is declared by {len(owners)} packs")

    id_to_rel = {manifest.get("pack"): rel for rel, manifest in manifests.items()
                 if isinstance(manifest.get("pack"), str)}
    for rel, rs in ruleset_refs:
        rrel = rel_to(rs, root)
        _, fm = frontmatter(rs)
        if fm is False or not isinstance(fm, dict):
            res.add("K09", rrel, "ruleset has no readable frontmatter")
            continue
        refs = fm.get("rules")
        if refs is None:
            res.add("K09", rrel, "ruleset declares no rules:")
            continue
        if isinstance(refs, str):
            refs = [refs]
        if not isinstance(refs, list):
            res.add("K09", rrel, "rules: is not a list")
            continue
        includes = manifests.get(rel, {}).get("includes") or []
        if isinstance(includes, str):
            includes = [includes]
        available = set(rule_ids_by_pack.get(rel, set()))
        for inc in includes:
            inc_rel = id_to_rel.get(str(inc))
            if inc_rel:
                available |= rule_ids_by_pack.get(inc_rel, set())
        unknown = [str(r) for r in refs if str(r) not in available]
        if unknown:
            res.add("K09", rrel, "rules not present in pack or includes: " + ", ".join(sorted(unknown)))

    catalogue = root / "packs.yaml"
    if catalogue.is_file():
        _, cdocs = load_yaml_docs(catalogue)
        if isinstance(cdocs, Exception):
            res.add("K05", "packs.yaml", "catalogue is not YAML")
        else:
            real = [doc for doc in cdocs if doc is not None]
            if len(real) != 1:
                res.add("K05", "packs.yaml", f"catalogue must be a single document (found {len(real)})")
            cat = real[0] if real else None
            entries = cat.get("packs") if isinstance(cat, dict) else None
            if not isinstance(entries, dict):
                res.add("K05", "packs.yaml", "catalogue has no packs mapping")
            else:
                catalog_paths = set()
                for key, entry in entries.items():
                    if not isinstance(entry, dict):
                        res.add("K05", "packs.yaml", f"entry '{key}' is not a mapping")
                        continue
                    path = entry.get("path")
                    if not isinstance(path, str):
                        res.add("K05", "packs.yaml", f"entry '{key}' has no path")
                        continue
                    catalog_paths.add(path.rstrip("/"))
                    target = root / path
                    manifest = manifests.get(path.rstrip("/"))
                    if not (target / "pack.yaml").is_file():
                        res.add("K05", "packs.yaml", f"entry '{key}' path does not resolve to a pack.yaml: {path}")
                        continue
                    if manifest is None:
                        continue
                    if not str(entry.get("version", "")).strip():
                        res.add("K05", "packs.yaml", f"entry '{key}' has no version")
                    version = entry.get("version")
                    if version is not None and str(version) != str(manifest.get("version")):
                        res.add("K05", "packs.yaml", f"entry '{key}' version {version} != manifest {manifest.get('version')}")
                    names = {manifest.get("pack")}
                    aliases = manifest.get("aliases") or []
                    if isinstance(aliases, str):
                        aliases = [aliases]
                    names.update(aliases)
                    if key not in names:
                        res.add("K05", "packs.yaml", f"entry '{key}' is neither pack nor alias of {path}")
                for pack in discover(root):
                    rel = rel_to(pack, root)
                    if rel not in catalog_paths:
                        res.add("K05", "packs.yaml", f"pack '{rel}' is not in the catalogue (run tools/build-packs-index.py)")
    else:
        res.add("K05", "packs.yaml", "catalogue packs.yaml not found")

    k10_notes = []
    for pack in discover(root):
        rel = rel_to(pack, root)
        manifest = manifests.get(rel, {})
        if manifest.get("kind") == "methodology" and not (pack / "rules").is_dir() and not (pack / "constructors").is_dir():
            catalog = manifest.get("patterns")
            declared = [catalog] if isinstance(catalog, str) and (pack / catalog).is_dir() else []
            if not declared:
                declared = sorted(p.name for p in pack.iterdir()
                                  if p.is_dir() and p.name.endswith("-patterns") and not skipped(Path(p.name)))
            if declared:
                k10_notes.append({"pack": rel, "catalog": declared})

    k11 = {"scanned": 0, "unreachable": 0, "packs": 0, "capped": [], "examples": []}
    for pack in discover(root):
        rel = rel_to(pack, root)
        files = [p for p in sorted(pack.rglob("*.md")) if not skipped(p.relative_to(pack))]
        capped = len(files) > MD_CAP
        if capped:
            files = files[:MD_CAP]
            k11["capped"].append(rel)
        texts, sources = {}, []
        readme = pack / "README.md"
        if readme.is_file():
            sources.append(("README.md", readme.read_text(encoding="utf-8", errors="replace")))
        index_md = pack / "INDEX.md"
        if index_md.is_file():
            sources.append(("INDEX.md", index_md.read_text(encoding="utf-8", errors="replace")))
        sources.append(("barrel", barrel_text.get(rel, "")))
        for md in files:
            body = md.read_text(encoding="utf-8", errors="replace")
            texts[md] = body
            sources.append((rel_to(md, pack), body))
        md_set = set(files)
        unreachable = 0
        for md in files:
            name = rel_to(md, pack)
            if md == readme or md == index_md:
                continue
            found = False
            for source_name, body in sources:
                if source_name == name:
                    continue
                if name in body or md.name in body:
                    found = True
                    break
                for token in MD_LINK.findall(body):
                    token = token.lstrip("./")
                    if token.startswith("/"):
                        continue
                    try:
                        resolved = (pack / source_name).parent / token
                        if resolved.resolve() == md.resolve():
                            found = True
                            break
                    except OSError:
                        pass
                    if token.endswith(name):
                        found = True
                        break
                if found:
                    break
            if not found:
                unreachable += 1
                if len(k11["examples"]) < 8:
                    k11["examples"].append(f"{rel}:{name}")
                res.add("K11", f"{rel}:{name}", "not mentioned by barrel, README or any sibling doc", warn=True)
        k11["scanned"] += len(files)
        k11["unreachable"] += unreachable
        if unreachable:
            k11["packs"] += 1
    k11["cap"] = MD_CAP
    k11["capped_count"] = len(k11["capped"])

    def rel_id(rel: str) -> str:
        return str(manifests.get(rel, {}).get("pack", ""))

    # ---- K16/K17/K18: family, base/variant and includes coherence ----
    id_to_rel_local = {}
    family_members = defaultdict(list)
    for rel, man in manifests.items():
        pid = str(man.get("pack", "")).strip()
        if pid:
            id_to_rel_local[pid] = rel
        fam = str(man.get("family", "")).strip()
        if fam:
            family_members[fam].append(rel)

    alias_family = {}
    for rel, man in manifests.items():
        fam = str(man.get("family", "")).strip()
        aliases = man.get("aliases") or []
        if isinstance(aliases, str):
            aliases = [aliases]
        for alias in aliases:
            alias = str(alias).strip()
            if not alias:
                continue
            if alias in alias_family and alias_family[alias] != fam:
                res.add("K17", rel, f"alias '{alias}' already names family '{alias_family[alias]}'")
            alias_family[alias] = fam

    for rel, man in manifests.items():
        fam = str(man.get("family", "")).strip()
        selectable = man.get("selectable", True)
        if not isinstance(selectable, bool):
            res.add("K16", rel, "selectable must be a boolean")
            selectable = True
        if selectable is False:
            if man.get("exclusive"):
                res.add("K16", rel, "a non-selectable base cannot be exclusive")
            included_by = [
                other for other, m in manifests.items()
                if rel_id(rel) in [str(x) for x in (m.get("includes") or [])]
            ]
            if not included_by:
                res.add("K16", rel, "non-selectable pack is not included by any pack", warn=True)
        includes = man.get("includes") or []
        if isinstance(includes, str):
            includes = [includes]
        for inc in includes:
            target = id_to_rel_local.get(str(inc))
            if not target:
                res.add("K17", rel, f"includes unknown pack '{inc}'")
                continue
            target_manifest = manifests.get(target, {})
            if (str(target_manifest.get("family", "")).strip() == fam
                    and target_manifest.get("selectable", True) is not False):
                res.add("K17", rel, f"includes '{inc}', a selectable pack of the same family")
        if selectable and len(family_members.get(fam, [])) > 1:
            if not man.get("variant"):
                res.add("K16", rel, "selectable pack in a multi-variant family must declare variant")
            drift = man.get("drift") or []
            if isinstance(drift, str):
                drift = [drift]
            if not drift:
                res.add("K18", rel, "selectable pack in a multi-variant family declares no drift", warn=True)
            elif not any(
                frontmatter(p)[1].get("category") == "drift"
                for p in (root / rel / "rules").rglob("*.md")
            ):
                res.add("K18", rel, "no rule with category 'drift'", warn=True)

    groups = defaultdict(list)
    for rel, ids in rule_ids_by_pack.items():
        for rid in ids:
            groups[rid].append(rel)
    for rid, owners in sorted(groups.items()):
        if len(owners) < 2:
            continue
        allowed = False
        families = {manifests.get(rel, {}).get("family") for rel in owners}
        if (len(families) == 1 and None not in families
                and all(manifests.get(rel, {}).get("exclusive") is True for rel in owners)):
            allowed = True
        for rel in owners:
            manifest = manifests.get(rel, {})
            includes = manifest.get("includes") or []
            if isinstance(includes, str):
                includes = [includes]
            for other in owners:
                other_id = manifests.get(other, {}).get("pack")
                if rel != other and other_id in includes:
                    allowed = True
        for rel in owners:
            for md in rule_docs.get(rel, []):
                if md.parent.name != rid:
                    continue
                _, fm = frontmatter(md)
                if isinstance(fm, dict) and str(fm.get("overrides", "")) == rid:
                    allowed = True
        if not allowed:
            if len(families) == 1 and None not in families:
                res.add("K12", ", ".join(sorted(owners)),
                        f"rule-id '{rid}' duplicated across {len(owners)} packs of one family")
            else:
                res.add("K12", ", ".join(sorted(owners)),
                        f"rule-id '{rid}' duplicated across families (extract a shared base)",
                        warn=True)

    # ---- methodologies are reference, not composable artifacts (§10) ----
    for rel, docs_ in rule_docs.items():
        for md in docs_:
            _, fm = frontmatter(md)
            if not isinstance(fm, dict) or "basis" not in fm:
                continue
            where = rel_to(md, root)
            raw = fm.get("basis")
            values = raw if isinstance(raw, list) else [raw]
            for value in values:
                if not isinstance(value, str) or not value.strip():
                    res.add("K13", where, "basis: must be a non-empty path")
                    continue
                if not (root / value).is_file():
                    res.add("K13", where, f"basis does not resolve: {value}")

    tech_markers = (".php", ".ts", ".tsx", "PDO", "@nestjs", "prisma",
                    "angular", "react", "flutter")
    for rel, manifest in manifests.items():
        if manifest.get("kind") != "methodology":
            continue
        hits = set()
        for md in rule_docs.get(rel, []):
            _, fm = frontmatter(md)
            if not isinstance(fm, dict):
                continue
            gate = fm.get("gate")
            if not isinstance(gate, str) or not gate.strip():
                continue
            candidates = [md.parent / gate, root / rel / gate]
            gate_path = next((c for c in candidates if c.is_file()), None)
            if gate_path is None:
                continue
            text = gate_path.read_text(encoding="utf-8", errors="replace")
            for marker in tech_markers:
                if marker in text:
                    hits.add(marker)
        if hits:
            res.add("K14", rel,
                    "methodology checkers use technology markers: " + ", ".join(sorted(hits)),
                    warn=not args.strict)

    # ---- K15: every gate has a fixture that executes it (§5) ----
    k15 = {"packs": 0, "total": 0, "covered": 0, "zero": [], "uncovered": []}
    for pack in discover(root):
        rel = rel_to(pack, root)
        gates = [p for p in sorted(pack.rglob("*.py"))
                 if not skipped(p.relative_to(pack)) and GATE_FILE.match(p.name)]
        if not gates:
            continue
        harness_text = []
        for sub in ("tests", "fixtures"):
            directory = pack / sub
            if not directory.is_dir():
                continue
            for candidate in sorted(directory.rglob("*")):
                if not candidate.is_file() or skipped(candidate.relative_to(pack)):
                    continue
                try:
                    harness_text.append(candidate.read_text(encoding="utf-8", errors="ignore"))
                except OSError:
                    continue
        blob = "\n".join(harness_text)
        referenced = [g for g in gates if g.name in blob]
        missing = [g for g in gates if g.name not in blob]
        k15["packs"] += 1
        k15["total"] += len(gates)
        k15["covered"] += len(referenced)
        if not referenced:
            k15["zero"].append(rel)
        if missing:
            k15["uncovered"].extend(f"{rel}:{rel_to(g, pack)}" for g in missing[:8])
        res.add("K15", rel,
                f"{len(referenced)}/{len(gates)} gates referenced from tests/ or fixtures/",
                warn=True)

    fail_rows = res.fails()
    status = "FAIL" if fail_rows else "PASS"

    if args.json:
        print(json.dumps({
            "tool": "check-packs",
            "status": status,
            "strict": args.strict,
            "violations": res.rows,
            "k10_methodology": k10_notes,
            "k11": k11,
            "k15": k15,
        }, indent=2, ensure_ascii=False))
    else:
        print(f"{status} check-packs")
        for row in res.rows:
            tag = "WARN " if row["warn"] else ""
            print(f"{tag}{row['code']} {row['where']}: {row['detail']}")
        if k11["unreachable"]:
            cap = f"; capped: {', '.join(k11['capped'])}" if k11["capped"] else ""
            print(f"K11 summary: {k11['packs']} packs with unreachable docs, "
                  f"{k11['unreachable']} unreachable of {k11['scanned']} scanned"
                  f" (cap {MD_CAP}){cap}")
        if k15["total"]:
            pct = 100.0 * k15["covered"] / k15["total"]
            print(f"K15 summary: {k15['covered']}/{k15['total']} gates referenced by a fixture "
                  f"({pct:.1f}%); {len(k15['zero'])} pack(s) with zero coverage")
            print("K15: always WARN (never fails, even with --strict) until gate coverage is 100%.")

    return 1 if (fail_rows or (args.strict and k11["unreachable"])) else 0


if __name__ == "__main__":
    sys.exit(main())

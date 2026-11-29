#!/usr/bin/env python3
"""Deterministic documentation gate for akuri-docs.

Checks D01-D14 from protocol/DOCS-PROTOCOL.md and returns:
  0 PASS, 1 FAIL, 2 BLOCKED

Usage:
  python3 check-docs.py --repo . [--build] [--json] [--write-ledger]
"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

PASS, WARN, FAIL = "PASS", "WARN", "FAIL"
LEVEL_ORDER = {PASS: 0, WARN: 1, FAIL: 2}

IMAGE_RE = re.compile(r"!\[[^\]]*\]\(([^)\s]+)(?:\s+\"[^\"]*\")?\)")
LINK_RE = re.compile(r"(?<!!)\[[^\]]*\]\(([^)\s]+)(?:\s+\"[^\"]*\")?\)")
MD_FILE_RE = re.compile(r"^(\d{2})-[^/]+\.md$")
# Solo marcadores de contenido pendiente, no referencias a la variable CAMBIA.
MARKERS = re.compile(r"(^|\s)(TODO|TBD|FIXME)(:|\s|$)")
SECRETS = [
    re.compile(r"-----BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY-----"),
    re.compile(r"(?i)\b(password|passwd|secret|api[_-]?key|access[_-]?token)\s*[:=]\s*[^\s`'\"]{6,}"),
    re.compile(r"\bAKIA[0-9A-Z]{16}\b"),
    re.compile(r"\bsk-[A-Za-z0-9]{20,}\b"),
]


class Report:
    def __init__(self, project: str = "") -> None:
        self.project = project
        self.items: list[dict] = []

    def add(self, code: str, level: str, message: str) -> None:
        self.items.append({"code": code, "level": level, "message": message})

    def worst(self) -> str:
        level = PASS
        for item in self.items:
            if LEVEL_ORDER[item["level"]] > LEVEL_ORDER[level]:
                level = item["level"]
        return level

    def counts(self) -> dict:
        return {
            "pass": sum(1 for i in self.items if i["level"] == PASS),
            "warn": sum(1 for i in self.items if i["level"] == WARN),
            "fail": sum(1 for i in self.items if i["level"] == FAIL),
        }


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def sha_tree(root: Path, paths: list[Path]) -> str:
    digest = hashlib.sha256()
    for path in sorted(paths):
        rel = path.relative_to(root).as_posix()
        digest.update(rel.encode("utf-8"))
        digest.update(b"\0")
        digest.update(sha256_file(path).encode("ascii"))
        digest.update(b"\0")
    return digest.hexdigest()


def load_json(path: Path):
    with path.open("r", encoding="utf-8") as handle:
        return json.load(handle)


def write_json(path: Path, data) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    tmp.replace(path)


def app_version(repo: Path, config: dict) -> str | None:
    rel = config.get("appVersion")
    if not rel:
        return None
    path = repo / rel
    if not path.is_file():
        return None
    try:
        data = load_json(path)
    except json.JSONDecodeError:
        return None
    return str(data.get("version")) if data.get("version") else None


def configured_manuals(config: dict) -> dict:
    manuals = config.get("manuals")
    return manuals if isinstance(manuals, dict) else {}


def manual_paths(repo: Path, spec: dict) -> dict:
    return {
        "root": repo / spec["root"],
        "source": repo / spec["source"],
        "assets": repo / spec["assets"] if spec.get("assets") else None,
        "pdf": repo / spec["pdf"] if spec.get("pdf") else None,
        "captures": repo / spec["captures"] if spec.get("captures") else None,
    }


def source_files(source: Path) -> list[Path]:
    return sorted(p for p in source.glob("*.md") if p.is_file())


def all_assets(assets: Path | None) -> list[Path]:
    if not assets or not assets.is_dir():
        return []
    return sorted(p for p in assets.rglob("*") if p.is_file())


def resolve_link(base_dir: Path, ref: str, extra_roots: list[Path] | None = None) -> Path | None:
    ref = ref.split("#", 1)[0].strip()
    if not ref or ref.startswith(("http://", "https://", "mailto:", "tel:", "data:")):
        return None
    candidates = [base_dir / ref]
    for root in extra_roots or []:
        candidates.append(root / ref)
    for candidate in candidates:
        if candidate.exists():
            return candidate.resolve()
    return None


def check_d01(repo: Path, config: dict, report: Report) -> None:
    errors: list[str] = []
    if config.get("version") != 1:
        errors.append("falta version=1")
    if not config.get("project"):
        errors.append("falta project")
    if not isinstance(config.get("manuals"), dict) or not config["manuals"]:
        errors.append("manuals vacío")
    for rel_key in ("versions", "updates", "archive"):
        rel = config.get(rel_key)
        if not rel:
            errors.append(f"falta {rel_key}")
        elif not (repo / rel).exists():
            errors.append(f"{rel_key} no existe: {rel}")
    for manual_id, spec in configured_manuals(config).items():
        for key in ("edition", "app", "root", "source"):
            if not spec.get(key):
                errors.append(f"{manual_id}: falta {key}")
        for key in ("root", "source"):
            rel = spec.get(key)
            if rel and not (repo / rel).is_dir():
                errors.append(f"{manual_id}: {key} no existe: {rel}")
        for key in ("pdf",):
            rel = spec.get(key)
            if rel and not (repo / rel).parent.exists():
                errors.append(f"{manual_id}: directorio de {key} no existe: {rel}")
        if spec.get("assets") and not (repo / spec["assets"]).is_dir():
            errors.append(f"{manual_id}: assets no existe: {spec['assets']}")
    if not app_version(repo, config):
        errors.append(f"appVersion ilegible: {config.get('appVersion')}")
    if errors:
        for error in errors:
            report.add("D01", FAIL, error)
    else:
        report.add("D01", PASS, "contrato válido y rutas existentes")


def check_d02(repo: Path, config: dict, report: Report) -> None:
    missing: list[str] = []
    for manual_id, spec in configured_manuals(config).items():
        root = repo / spec["root"]
        for name in ("README.md", "VERSION.md", "CHANGELOG.md"):
            if not (root / name).is_file():
                missing.append(f"{manual_id}/{name}")
    if missing:
        report.add("D02", FAIL, "faltan documentos base: " + ", ".join(missing))
    else:
        report.add("D02", PASS, "README, VERSION y CHANGELOG por manual")


def check_d03(repo: Path, config: dict, report: Report) -> None:
    version = app_version(repo, config)
    if not version:
        report.add("D03", FAIL, "no se pudo leer la versión de la app")
        return
    errors: list[str] = []
    texts: dict[str, str] = {}
    versions_path = repo / config["versions"]
    versions_text = versions_path.read_text(encoding="utf-8") if versions_path.is_file() else ""
    for manual_id, spec in configured_manuals(config).items():
        if str(spec.get("app")) != version:
            errors.append(f"{manual_id}: app={spec.get('app')} ≠ {version}")
        root = repo / spec["root"]
        combined = ""
        for name in ("VERSION.md", "README.md"):
            path = root / name
            if path.is_file():
                combined += path.read_text(encoding="utf-8")
        texts[manual_id] = combined
        edition = str(spec.get("edition", ""))
        if edition and edition not in combined:
            errors.append(f"{manual_id}: edición {edition} no aparece en VERSION/README")
        if version not in combined:
            errors.append(f"{manual_id}: app {version} no aparece en VERSION/README")
        if versions_text and (edition not in versions_text or version not in versions_text):
            errors.append(f"{manual_id}: falta edición/app en {config['versions']}")
    if errors:
        for error in errors:
            report.add("D03", FAIL, error)
    else:
        report.add("D03", PASS, f"edición y app coherentes ({version})")


def check_d04(repo: Path, config: dict, report: Report) -> None:
    errors: list[str] = []
    for manual_id, spec in configured_manuals(config).items():
        root = repo / spec["root"]
        source = repo / spec["source"]
        readme = root / "README.md"
        if not readme.is_file():
            continue
        text = readme.read_text(encoding="utf-8")
        linked: set[Path] = set()
        for ref in LINK_RE.findall(text):
            if not ref.split("#", 1)[0].endswith(".md"):
                continue
            resolved = resolve_link(root, ref, [source])
            if resolved and resolved.is_relative_to(source.resolve()):
                linked.add(resolved)
            elif resolved is None:
                errors.append(f"{manual_id}: enlace roto en README: {ref}")
        files = {p.resolve() for p in source_files(source)}
        for missing in sorted(files - linked):
            errors.append(f"{manual_id}: capítulo no indexado: {missing.name}")
        for orphan in sorted(linked - files):
            errors.append(f"{manual_id}: índice apunta a inexistente: {orphan.name}")
    if errors:
        for error in errors:
            report.add("D04", FAIL, error)
    else:
        report.add("D04", PASS, "índice y capítulos coherentes")


def check_d05(repo: Path, config: dict, report: Report) -> None:
    errors: list[str] = []
    for manual_id, spec in configured_manuals(config).items():
        source = repo / spec["source"]
        numbers: list[int] = []
        seen: set[str] = set()
        for path in source_files(source):
            match = MD_FILE_RE.match(path.name)
            if not match:
                errors.append(f"{manual_id}: nombre fuera de convención: {path.name}")
                continue
            number = int(match.group(1))
            if path.name in seen:
                errors.append(f"{manual_id}: duplicado: {path.name}")
            seen.add(path.name)
            if number not in (0, 99):
                numbers.append(number)
        if numbers:
            expected = list(range(1, max(numbers) + 1))
            missing = sorted(set(expected) - set(numbers))
            duplicate = sorted({n for n in numbers if numbers.count(n) > 1})
            if missing:
                errors.append(f"{manual_id}: faltan capítulos {missing}")
            if duplicate:
                errors.append(f"{manual_id}: numeración duplicada {duplicate}")
    if errors:
        for error in errors:
            report.add("D05", FAIL, error)
    else:
        report.add("D05", PASS, "numeración contigua y única")


def check_d06(repo: Path, config: dict, report: Report) -> None:
    errors: list[str] = []
    warnings: list[str] = []
    for manual_id, spec in configured_manuals(config).items():
        root = repo / spec["root"]
        source = repo / spec["source"]
        assets = repo / spec["assets"] if spec.get("assets") else None
        used: set[Path] = set()
        for md in source_files(source):
            text = md.read_text(encoding="utf-8")
            for ref in IMAGE_RE.findall(text):
                if ref.startswith(("http://", "https://", "data:")):
                    continue
                resolved = resolve_link(md.parent, ref, [root, assets] if assets else [root])
                if resolved is None:
                    errors.append(f"{manual_id}/{md.name}: imagen no existe: {ref}")
                else:
                    used.add(resolved)
        if assets and assets.is_dir():
            unused = []
            for asset in all_assets(assets):
                if "archive" in asset.parts:
                    continue
                if asset.resolve() not in used:
                    unused.append(asset.relative_to(assets).as_posix())
            if unused:
                warnings.append(
                    f"{manual_id}: {len(unused)} imagen(es) sin referencia (p. ej. {unused[0]})"
                )
    for warning in warnings:
        report.add("D06", WARN, warning)
    if errors:
        for error in errors:
            report.add("D06", FAIL, error)
    elif not warnings:
        report.add("D06", PASS, "imágenes referenciadas y usadas")


def check_d07(repo: Path, config: dict, report: Report) -> None:
    errors: list[str] = []
    for manual_id, spec in configured_manuals(config).items():
        root = repo / spec["root"]
        source = repo / spec["source"]
        targets = [root / "README.md", *source_files(source)]
        for md in targets:
            if not md.is_file():
                continue
            text = md.read_text(encoding="utf-8")
            for ref in LINK_RE.findall(text):
                clean = ref.split("#", 1)[0]
                if not clean or not clean.endswith(".md"):
                    continue
                if clean.startswith(("http://", "https://", "mailto:")):
                    continue
                if resolve_link(md.parent, ref, [root, source]) is None:
                    errors.append(f"{manual_id}/{md.name}: enlace roto: {ref}")
    if errors:
        for error in errors:
            report.add("D07", FAIL, error)
    else:
        report.add("D07", PASS, "enlaces internos resueltos")


def check_d08(repo: Path, config: dict, report: Report) -> None:
    errors: list[str] = []
    for manual_id, spec in configured_manuals(config).items():
        root = repo / spec["root"]
        files = [root / "README.md", root / "VERSION.md", root / "CHANGELOG.md", *source_files(repo / spec["source"])]
        for path in files:
            if not path.is_file():
                continue
            for line_no, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
                if MARKERS.search(line):
                    errors.append(f"{manual_id}/{path.name}:{line_no}: marcador pendiente")
    if errors:
        for error in errors:
            report.add("D08", FAIL, error)
    else:
        report.add("D08", PASS, "sin marcadores pendientes")


def build_manifest_entry(repo: Path, spec: dict) -> dict:
    source = repo / spec["source"]
    assets = repo / spec["assets"] if spec.get("assets") else None
    files = source_files(source) + all_assets(assets)
    pdf = repo / spec["pdf"] if spec.get("pdf") else None
    return {
        "edition": str(spec.get("edition")),
        "app": str(spec.get("app")),
        "sourceHash": sha_tree(repo, files),
        "pdf": spec.get("pdf"),
        "pdfHash": sha256_file(pdf) if pdf and pdf.is_file() else None,
        "builtAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
    }


def run_build(repo: Path, spec: dict, report: Report, code: str) -> bool:
    command = spec.get("build")
    if not command:
        report.add(code, FAIL, f"{spec.get('root')}: no hay comando build")
        return False
    result = subprocess.run(
        command,
        shell=True,
        cwd=repo,
        capture_output=True,
        text=True,
    )
    if result.returncode != 0:
        tail = (result.stderr or result.stdout or "").strip().splitlines()[-3:]
        report.add(code, FAIL, f"build falló ({result.returncode}): {' | '.join(tail)}")
        return False
    report.add(code, PASS, "build de PDF en 0")
    return True


def check_d09(repo: Path, config: dict, report: Report, do_build: bool) -> None:
    manifest_path = repo / config["manifest"] if config.get("manifest") else None
    manifest = load_json(manifest_path) if manifest_path and manifest_path.is_file() else {"manuals": {}}
    errors: list[str] = []
    warnings: list[str] = []
    checked = 0
    updated = dict(manifest.get("manuals", {}))
    for manual_id, spec in configured_manuals(config).items():
        pdf = repo / spec["pdf"] if spec.get("pdf") else None
        if not pdf:
            continue
        checked += 1
        if do_build and not run_build(repo, spec, report, "D13"):
            continue
        if not pdf.is_file():
            errors.append(f"{manual_id}: PDF no existe: {spec['pdf']}")
            continue
        entry = build_manifest_entry(repo, spec)
        previous = manifest.get("manuals", {}).get(manual_id)
        if do_build or previous is None:
            updated[manual_id] = entry
            if previous is None and not do_build:
                warnings.append(f"{manual_id}: sin manifiesto; ejecuta build-docs.py")
        elif previous.get("sourceHash") != entry["sourceHash"] or previous.get("edition") != entry["edition"] or previous.get("app") != entry["app"]:
            errors.append(f"{manual_id}: PDF obsoleto frente a md/ (regenera con build-docs.py)")
        elif previous.get("pdfHash") and previous["pdfHash"] != entry["pdfHash"]:
            errors.append(f"{manual_id}: el PDF cambió fuera del build (hash distinto)")
    if do_build and updated and manifest_path:
        write_json(manifest_path, {
            "generatedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
            "project": config.get("project"),
            "manuals": updated,
        })
    for warning in warnings:
        report.add("D09", WARN, warning)
    if errors:
        for error in errors:
            report.add("D09", FAIL, error)
    elif not warnings:
        if checked:
            report.add("D09", PASS, "PDF presente y vigente")
        else:
            report.add("D09", PASS, "sin PDF declarado en el contrato")


def check_d10(repo: Path, config: dict, report: Report) -> None:
    errors: list[str] = []
    warnings: list[str] = []
    for manual_id, spec in configured_manuals(config).items():
        rel = spec.get("captures")
        if not rel:
            continue
        path = repo / rel
        if not path.is_file():
            errors.append(f"{manual_id}: capture-report no existe: {rel}")
            continue
        try:
            data = load_json(path)
        except json.JSONDecodeError:
            errors.append(f"{manual_id}: capture-report JSON inválido")
            continue
        if str(data.get("manualEdition")) != str(spec.get("edition")):
            errors.append(f"{manual_id}: captures de edición {data.get('manualEdition')} ≠ {spec.get('edition')}")
        if str(data.get("appVersion")) != str(spec.get("app")):
            errors.append(f"{manual_id}: captures de app {data.get('appVersion')} ≠ {spec.get('app')}")
        shots = data.get("shots") or []
        for shot in shots:
            file_rel = shot.get("file")
            if file_rel and not (repo / file_rel).is_file():
                errors.append(f"{manual_id}: captura inexistente: {file_rel}")
            if shot.get("markerOk") is False:
                warnings.append(f"{manual_id}: marcador no verificado en {shot.get('id')}")
    for warning in warnings:
        report.add("D10", WARN, warning)
    if errors:
        for error in errors:
            report.add("D10", FAIL, error)
    elif not warnings:
        report.add("D10", PASS, "capturas coherentes con la edición")


def collect_ledger(repo: Path, config: dict) -> dict:
    archive = repo / config["archive"]
    files = sorted(p for p in archive.rglob("*") if p.is_file())
    return {p.relative_to(repo).as_posix(): sha256_file(p) for p in files}


def check_d11(repo: Path, config: dict, report: Report, write_ledger: bool) -> None:
    ledger_path = repo / config["ledger"] if config.get("ledger") else None
    current = collect_ledger(repo, config)
    if write_ledger and ledger_path:
        write_json(ledger_path, {
            "generatedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
            "files": current,
        })
        report.add("D11", PASS, f"ledger de archivo escrito ({len(current)} archivos)")
        return
    if not ledger_path or not ledger_path.is_file():
        report.add("D11", WARN, "sin ledger de archivo congelado")
        return
    previous = load_json(ledger_path).get("files", {})
    changed = [path for path, digest in previous.items() if current.get(path) != digest]
    added = [path for path in current if path not in previous]
    if changed or added:
        message = f"archive cambió: {len(changed)} modificados, {len(added)} nuevos"
        report.add("D11", FAIL, message)
    else:
        report.add("D11", PASS, "archive inmutable")


def check_d12(repo: Path, config: dict, report: Report) -> None:
    findings: list[str] = []
    for manual_id, spec in configured_manuals(config).items():
        root = repo / spec["root"]
        files = [root / "README.md", root / "VERSION.md", root / "CHANGELOG.md", *source_files(repo / spec["source"])]
        for path in files:
            if not path.is_file():
                continue
            text = path.read_text(encoding="utf-8")
            for pattern in SECRETS:
                match = pattern.search(text)
                if match:
                    findings.append(f"{manual_id}/{path.name}: posible secreto ({match.group(0)[:24]}…)")
    if findings:
        for finding in findings:
            report.add("D12", WARN, finding)
    else:
        report.add("D12", PASS, "sin secretos evidentes")


def check_d14(repo: Path, config: dict, report: Report) -> None:
    assertions = config.get("assertions") or []
    if not assertions:
        report.add("D14", PASS, "sin aserciones declaradas")
        return
    errors: list[str] = []
    for assertion in assertions:
        rel = assertion.get("file")
        contains = assertion.get("contains")
        path = repo / rel if rel else None
        if not path or not path.is_file():
            errors.append(f"asertion: archivo no existe: {rel}")
            continue
        text = path.read_text(encoding="utf-8")
        if contains and not re.search(contains, text, re.MULTILINE):
            errors.append(f"asertion: {rel} no contiene /{contains}/")
        not_contains = assertion.get("notContains")
        if not_contains and re.search(not_contains, text, re.MULTILINE):
            errors.append(f"asertion: {rel} contiene /{not_contains}/")
    if errors:
        for error in errors:
            report.add("D14", FAIL, error)
    else:
        report.add("D14", PASS, f"{len(assertions)} aserciones cumplidas")


def main() -> int:
    parser = argparse.ArgumentParser(description="Deterministic documentation gate")
    parser.add_argument("--repo", default=".", help="repository root")
    parser.add_argument("--config", default="docs.config.json", help="contract path")
    parser.add_argument("--build", action="store_true", help="run PDF builds (D13)")
    parser.add_argument("--write-ledger", action="store_true", help="freeze archive hashes")
    parser.add_argument("--json", action="store_true", help="machine-readable output")
    args = parser.parse_args()

    repo = Path(args.repo).expanduser().resolve()
    config_path = repo / args.config
    if not config_path.is_file():
        payload = {
            "result": "BLOCKED",
            "error": f"contrato no encontrado: {config_path}",
        }
        print(json.dumps(payload, ensure_ascii=False, indent=2) if args.json else payload["error"])
        return 2
    try:
        config = load_json(config_path)
    except json.JSONDecodeError as error:
        payload = {"result": "BLOCKED", "error": f"contrato inválido: {error}"}
        print(json.dumps(payload, ensure_ascii=False, indent=2) if args.json else payload["error"])
        return 2

    report = Report(config.get("project", ""))
    check_d01(repo, config, report)
    if report.worst() == FAIL:
        return finish(report, args.json)
    check_d02(repo, config, report)
    check_d03(repo, config, report)
    check_d04(repo, config, report)
    check_d05(repo, config, report)
    check_d06(repo, config, report)
    check_d07(repo, config, report)
    check_d08(repo, config, report)
    check_d09(repo, config, report, args.build)
    check_d10(repo, config, report)
    check_d11(repo, config, report, args.write_ledger)
    check_d12(repo, config, report)
    check_d14(repo, config, report)
    return finish(report, args.json)


def finish(report: Report, as_json: bool) -> int:
    result = report.worst()
    counts = report.counts()
    if as_json:
        print(json.dumps({
            "project": report.project,
            "result": result,
            "counts": counts,
            "items": report.items,
        }, ensure_ascii=False, indent=2))
    else:
        print(f"DOCS CHECK — {report.project}")
        for item in report.items:
            print(f"[{item['level']:4}] {item['code']}  {item['message']}")
        print(
            f"RESULT: {result} "
            f"({counts['fail']} fail, {counts['warn']} warn, {counts['pass']} pass)"
        )
    return 0 if result in (PASS, WARN) else 1


if __name__ == "__main__":
    sys.exit(main())

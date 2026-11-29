#!/usr/bin/env python3
"""check-beta.py — gate del protocolo BETA-TESTING.

Valida un run de akuri-beta-tester: que el informe, el plan y los sub-runs sean
coherentes, que el veredicto sea el exit code, que cada spec del plan tenga su
sub-run íntegro, que los AC estén cubiertos, que los artefactos existan con su
sha256, que la limpieza se haya ejecutado y que no haya secretos filtrados.

Uso: python3 tools/check-beta.py <run-dir>
Salida: 0 informe válido, 1 inválido, 2 faltan archivos.

Un FAIL bien documentado también es un informe válido: el gate valida la
evidencia, no el resultado del producto.
"""
from __future__ import annotations

import hashlib
import json
import re
import sys
from pathlib import Path

EXIT_BY_VERDICT = {"PASS": 0, "FAIL": 1, "BLOCKED": 2}
SEVERITIES = {"S1", "S2", "S3", "S4"}
LOCAL_HOSTS = {"127.0.0.1", "localhost", "::1"}
SECRET_PATTERNS = [
    re.compile(r"token=[A-Za-z0-9_\-\.]{12,}"),
    re.compile(r"Bearer\s+[A-Za-z0-9_\-\.]{12,}"),
    re.compile(r"password\s*[:=]\s*\S{4,}", re.I),
    re.compile(r"(?:sk|pk)_(?:live|test)_[A-Za-z0-9]{8,}"),
    re.compile(r"https://[^/\s]+\.neon\.tech[^\s]*\?[^\s]+", re.I),
]


def sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def host_of(url: str) -> str | None:
    match = re.match(r"^[a-zA-Z]+://([^/:?#]+)", str(url))
    return match.group(1).lower() if match else None


def check_sub_run(run_dir: Path, entry: dict, fails: list[str]) -> dict:
    sub_dir = run_dir / str(entry.get("out", ""))
    result_path = sub_dir / "result.json"
    spec_path = sub_dir / "spec.json"
    if not result_path.is_file() or not spec_path.is_file():
        fails.append(f"B05: sub-run {entry.get('id')} sin result.json o spec.json en {entry.get('out')}")
        return {}
    try:
        result = json.loads(result_path.read_text(encoding="utf-8"))
        spec = json.loads(spec_path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        fails.append(f"B05: sub-run {entry.get('id')} con JSON inválido: {exc}")
        return {}

    verdict = result.get("verdict")
    exit_code = result.get("exitCode")
    if EXIT_BY_VERDICT.get(verdict) != exit_code:
        fails.append(f"B06: sub-run {entry.get('id')} verdict {verdict} != exit {exit_code}")
    if verdict != entry.get("verdict") or exit_code != entry.get("exitCode"):
        fails.append(f"B06: sub-run {entry.get('id')} no coincide con el agregado")

    acs = {str(a) for a in spec.get("acs", [])}
    steps = result.get("steps", [])
    step_acs = {str(s.get("ac")) for s in steps if s.get("ac")}
    if acs and acs - step_acs:
        fails.append(f"B06: sub-run {entry.get('id')} con AC sin paso: {sorted(acs - step_acs)}")
    if verdict == "PASS" and acs:
        passed = {str(s.get("ac")) for s in steps if s.get("ac") and s.get("result") == "PASS"}
        if acs - passed:
            fails.append(f"B06: sub-run {entry.get('id')} PASS con AC sin PASS: {sorted(acs - passed)}")

    for art in result.get("artifacts", []):
        target = sub_dir / str(art.get("file", ""))
        if not target.is_file():
            fails.append(f"B06: sub-run {entry.get('id')} sin artefacto {art.get('file')}")
        elif sha256(target) != art.get("sha256"):
            fails.append(f"B06: sub-run {entry.get('id')} sha256 no coincide para {art.get('file')}")
    if not result.get("artifacts"):
        fails.append(f"B06: sub-run {entry.get('id')} sin artefactos")
    return result


def main() -> int:
    if len(sys.argv) != 2:
        print("usage: python3 tools/check-beta.py <run-dir>")
        return 2
    run_dir = Path(sys.argv[1])
    result_path = run_dir / "beta-result.json"
    plan_path = run_dir / "plan.json"
    report_path = run_dir / "BETA-RUN.md"

    missing = [p.name for p in (result_path, plan_path, report_path) if not p.is_file()]
    if missing:
        print(f"FAIL B00: faltan {', '.join(missing)} en {run_dir}")
        return 2

    try:
        result = json.loads(result_path.read_text(encoding="utf-8"))
        plan = json.loads(plan_path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        print(f"FAIL B01: JSON inválido: {exc}")
        return 1

    fails: list[str] = []
    warns: list[str] = []

    verdict = result.get("verdict")
    exit_code = result.get("exitCode")
    if verdict not in EXIT_BY_VERDICT:
        fails.append(f"B01: verdict inválido {verdict!r}")
    elif EXIT_BY_VERDICT[verdict] != exit_code:
        fails.append(f"B01: verdict {verdict} != exitCode {exit_code}")

    if verdict == "PASS":
        if not result.get("commit"):
            fails.append("B02: PASS sin commit")
        if result.get("dirty") and not result.get("exploratory"):
            fails.append("B02: PASS con árbol sucio y sin marcar exploratorio")
        if result.get("exploratory"):
            warns.append("W01: run exploratorio: no se cita como evidencia")
        blocking = [f for f in result.get("findings", []) if f.get("severity") in ("S1", "S2")]
        if blocking:
            fails.append(f"B02: PASS con hallazgos S1/S2: {[f.get('id') for f in blocking]}")

    auth = result.get("authorization") or {}
    if not auth.get("adr"):
        fails.append("B03: run sin ADR declarado")
    if not auth.get("approvedBy"):
        fails.append("B03: run sin firma (approvedBy)")
    if not auth.get("scope"):
        fails.append("B03: run sin alcance (scope)")

    sandbox = result.get("sandbox") or {}
    if sandbox.get("mode") != "local-isolated":
        fails.append(f"B04: sandbox.mode {sandbox.get('mode')!r} != local-isolated")
    allowed = {str(h).lower() for h in sandbox.get("allowedHosts") or []}
    if not allowed or not allowed <= LOCAL_HOSTS:
        fails.append(f"B04: allowedHosts no son locales: {sorted(allowed)}")
    for url in [result.get("target", {}).get("baseURL")] + [
        (plan.get("sandbox", {}).get("start") or {}).get("readyUrl")
    ]:
        if url and host_of(url) not in allowed:
            if verdict == "BLOCKED":
                warns.append(f"W05: URL fuera del sandbox (motivo del BLOCKED): {url}")
            else:
                fails.append(f"B04: URL fuera del sandbox: {url}")

    planned = [str(s.get("id")) for s in plan.get("specs", [])]
    executed = [str(s.get("id")) for s in result.get("specs", [])]
    if planned and not set(planned) <= set(executed):
        missing_specs = sorted(set(planned) - set(executed))
        if verdict == "BLOCKED":
            warns.append(f"W03: specs del plan no ejecutados por BLOCKED: {missing_specs}")
        else:
            fails.append(f"B05: specs del plan sin sub-run: {missing_specs}")
    if not executed and verdict != "BLOCKED":
        fails.append("B05: el run no ejecutó ningún spec")

    totals = {"PASS": 0, "FAIL": 0, "BLOCKED": 0}
    for entry in result.get("specs", []):
        check_sub_run(run_dir, entry, fails)
        totals[entry.get("verdict", "BLOCKED")] = totals.get(entry.get("verdict", "BLOCKED"), 0) + 1
    if result.get("totals") != totals:
        fails.append(f"B12: totals {result.get('totals')} != {totals}")

    ids = [f.get("id") for f in result.get("findings", [])]
    if len(ids) != len(set(ids)):
        fails.append("B07: ids de hallazgo duplicados")
    for finding in result.get("findings", []):
        if finding.get("severity") not in SEVERITIES:
            fails.append(f"B07: severidad inválida en {finding.get('id')}: {finding.get('severity')}")

    cleanup = sandbox.get("cleanup") or []
    if sandbox.get("appStarted") and not cleanup and not sandbox.get("appLog"):
        warns.append("W02: app arrancada sin cleanup declarado")
    for step in cleanup:
        if step.get("exitCode") not in (0,):
            fails.append(f"B09: limpieza no devolvió 0: {step.get('title')}")

    for art in result.get("artifacts", []):
        target = run_dir / str(art.get("file", ""))
        if not target.is_file():
            fails.append(f"B08: falta artefacto {art.get('file')}")
        elif sha256(target) != art.get("sha256"):
            fails.append(f"B08: sha256 no coincide para {art.get('file')}")
    if not result.get("artifacts"):
        if verdict == "BLOCKED":
            warns.append("W04: run BLOCKED antes de ejecutar: sin evidencia que citar")
        else:
            fails.append("B08: run sin artefactos")

    text = report_path.read_text(encoding="utf-8")
    if verdict and f"verdict: {verdict}" not in text:
        fails.append("B10: el informe no declara el verdict")
    if result.get("commit") and result["commit"] not in text:
        fails.append("B10: el informe no declara el commit")
    if result.get("run") and f"run: {result['run']}" not in text:
        fails.append("B10: el informe no declara el run")
    for pattern in SECRET_PATTERNS:
        if pattern.search(text):
            fails.append(f"B11: posible secreto en el informe: {pattern.pattern}")
            break

    for fail in fails:
        print(f"FAIL {fail}")
    for warn in warns:
        print(f"WARN {warn}")
    if fails:
        print(f"FAIL: {len(fails)} problema(s)")
        return 1
    print(
        f"PASS: {result.get('run')} {verdict} (exit {exit_code}), "
        f"{len(result.get('specs', []))} spec(s), {len(result.get('artifacts', []))} artefacto(s)"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())

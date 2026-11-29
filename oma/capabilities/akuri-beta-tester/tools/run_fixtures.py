#!/usr/bin/env python3
"""Fixtures del arnés de beta testing.

Prueba el mecanismo completo sin red y sin servicios externos:

  PASS     → run exit 0, check-beta 0
  FAIL     → run exit 1, check-beta 0 (un FAIL bien documentado es válido)
  BLOCKED  → run exit 2 por host no local, check-beta 0

Uso: python3 tools/run_fixtures.py
Salida: 0 si los cuatro códigos cuadran; 1 en caso contrario.
"""
from __future__ import annotations

import json
import shutil
import socket
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
APP = ROOT / "fixtures" / "app"
WORK = Path("/tmp/opencode/akuri-beta-fixtures")
ADR = WORK / "ADR-beta.md"


def free_port(start: int) -> int:
    for port in range(start, start + 60):
        with socket.socket() as sock:
            try:
                sock.bind(("127.0.0.1", port))
                return port
            except OSError:
                continue
    raise RuntimeError("sin puerto libre")


def write_json(path: Path, payload: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")


def spec(story: str, acs: list[str], base: str, steps: list[dict]) -> dict:
    return {
        "story": story,
        "baseURL": base,
        "acs": acs,
        "persona": {"id": "fixture-auditor"},
        "viewport": {"width": 1280, "height": 800},
        "policies": {"requireCleanTree": False},
        "steps": steps,
        "cleanup": [],
    }


def plan(run: str, story: str, base: str, specs: list[Path], start_port: int | None) -> dict:
    payload = {
        "schemaVersion": 1,
        "run": run,
        "target": {"project": "fixtures", "component": "app", "baseURL": base},
        "authorization": {
            "adr": str(ADR),
            "approvedBy": "fixtures",
            "approvedAt": "2026-10-31",
            "scope": "fixture-app",
            "dataPolicy": "ephemeral",
            "networkPolicy": "localhost-only",
        },
        "sandbox": {
            "mode": "local-isolated",
            "stateDir": str(WORK / "state" / run),
            "allowedHosts": ["127.0.0.1", "localhost"],
            "networkPolicy": "localhost-only",
            "envPolicy": "minimal",
            "cleanup": [],
        },
        "specs": [{"id": f"{run.lower()}-main", "file": str(p)} for p in specs],
        "policies": {"requireCleanTree": False, "forbidNonLocalHosts": True},
        "limitations": ["Fixture local: no autenticación real ni base de datos."],
    }
    if start_port:
        payload["sandbox"]["start"] = {
            "cmd": [
                sys.executable,
                "-m",
                "http.server",
                str(start_port),
                "--bind",
                "127.0.0.1",
                "--directory",
                str(APP),
            ],
            "cwd": str(ROOT),
            "readyUrl": base,
            "timeoutMs": 15000,
        }
    return payload


def run(cmd: list[str]) -> int:
    proc = subprocess.run(cmd, capture_output=True, text=True)
    tail = (proc.stdout or proc.stderr).strip().splitlines()[-3:]
    for line in tail:
        print(f"    {line}")
    return proc.returncode


def main() -> int:
    if WORK.exists():
        shutil.rmtree(WORK)
    WORK.mkdir(parents=True)
    ADR.write_text(
        "# ADR de fixture — autoriza un arnés de beta testing local\n\n"
        "Autoriza un arnés de beta testing sobre una app estática en localhost,\n"
        "con datos efímeros, limpieza obligatoria y veredicto por código de salida.\n",
        encoding="utf-8",
    )

    pass_port = free_port(41911)
    fail_port = free_port(pass_port + 1)
    pass_base = f"http://127.0.0.1:{pass_port}"
    fail_base = f"http://127.0.0.1:{fail_port}"

    good_steps = [
        {"id": "1", "ac": "AC-1", "title": "abrir la app", "action": "goto", "path": "/"},
        {"id": "2", "ac": "AC-1", "title": "el título existe", "action": "expectText", "role": "heading", "name": "Beta Fixture", "value": "Beta Fixture"},
        {"id": "3", "ac": "AC-2", "title": "escribir correo", "action": "fill", "role": "textbox", "name": "Correo electrónico", "value": "auditor+{{runId}}@example.test"},
        {"id": "4", "ac": "AC-2", "title": "entrar", "action": "click", "role": "button", "name": "Entrar"},
        {"id": "5", "ac": "AC-2", "title": "bienvenida", "action": "expectText", "role": "heading", "name": "Bienvenido", "value": "Bienvenido"},
    ]
    bad_steps = [
        {"id": "1", "ac": "AC-1", "title": "abrir la app", "action": "goto", "path": "/"},
        {"id": "2", "ac": "AC-1", "title": "texto inexistente", "action": "expectText", "role": "heading", "name": "No existe", "value": "No existe"},
    ]

    pass_spec = WORK / "specs" / "pass.json"
    fail_spec = WORK / "specs" / "fail.json"
    write_json(pass_spec, spec("BETA-FX-PASS", ["AC-1", "AC-2"], pass_base, good_steps))
    write_json(fail_spec, spec("BETA-FX-FAIL", ["AC-1"], fail_base, bad_steps))

    cases = [
        ("pass", plan("BETA-FX-PASS", "BETA-FX-PASS", pass_base, [pass_spec], pass_port), 0),
        ("fail", plan("BETA-FX-FAIL", "BETA-FX-FAIL", fail_base, [fail_spec], fail_port), 1),
        (
            "blocked",
            plan("BETA-FX-BLOCKED", "BETA-FX-BLOCKED", "https://beta.example.com", [pass_spec], None),
            2,
        ),
    ]

    results = []
    for name, payload, expected in cases:
        plan_path = WORK / "plans" / f"{name}.json"
        out_dir = WORK / "runs" / name
        write_json(plan_path, payload)
        print(f"  {name}: run")
        run_exit = run(
            [
                "node",
                str(ROOT / "tools" / "run-beta.mjs"),
                "--plan",
                str(plan_path),
                "--repo",
                str(ROOT),
                "--out",
                str(out_dir),
                "--exploratory",
            ]
        )
        print(f"  {name}: check-beta")
        check_exit = run([sys.executable, str(ROOT / "tools" / "check-beta.py"), str(out_dir)])
        results.append((name, run_exit, expected, check_exit))

    print("---")
    ok = True
    for name, run_exit, expected, check_exit in results:
        good = run_exit == expected and check_exit == 0
        ok = ok and good
        print(
            f"{name:8} run={run_exit} (esperado {expected}) check={check_exit} (esperado 0) "
            f"{'OK' if good else 'MAL'}"
        )
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())

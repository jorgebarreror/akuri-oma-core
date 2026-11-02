#!/usr/bin/env python3
"""CONSTRUCTOR: doc-new-evaluation — andamiaje del paquete de evaluación (N11).

Crea, por cada historia de un backlog, la carpeta `<ID> · <Título>` con los cuatro
documentos del mecanismo. No inventa contenido: los pasos quedan derivados de los
criterios y marcados para completar con los datos reales de la historia.

Uso:
  python3 tools/new-evaluation.py --backlog <backlog.md> --out <carpeta evaluation>
                                  [--history <carpeta history del proyecto>]
                                  [--story US-ACC-01] [--force]

Exit: 0 creado · 1 no se pudo escribir · 2 BLOCKED (backlog o salida inválidos)
"""
from __future__ import annotations

import argparse
import re
import shutil
import sys
from pathlib import Path

STORY_RE = re.compile(r"^####\s+([A-Z]+-[A-Z]+-\d+)\s+·\s+(.*)$")
PRIO_RE = re.compile(r"\*\*Prioridad:\*\*\s*(\w+)")
STATE_RE = re.compile(r"\*\*Estado:\*\*\s*(\w+)")


def parse(path: Path) -> list[dict]:
    stories, cur = [], None
    for line in path.read_text(encoding="utf-8").splitlines():
        m = STORY_RE.match(line)
        if m:
            cur = {"id": m.group(1), "title": m.group(2).strip(), "prio": "",
                   "state": "", "persona": "", "crit": "", "gap": "", "ev": ""}
            stories.append(cur)
            continue
        if cur is None:
            continue
        if line.startswith("**Prioridad:**"):
            p, s = PRIO_RE.search(line), STATE_RE.search(line)
            cur["prio"] = p.group(1) if p else ""
            cur["state"] = s.group(1) if s else ""
        elif line.startswith("**Como**"):
            cur["persona"] = line.strip()
        elif line.startswith("- Criterios:"):
            cur["crit"] = line[len("- Criterios:"):].strip()
        elif line.startswith("- Brecha:"):
            cur["gap"] = line[len("- Brecha:"):].strip()
        elif line.startswith("- Evidencia:"):
            cur["ev"] = line[len("- Evidencia:"):].strip()
    return stories


def criteria(story: dict) -> list[str]:
    items = [c.strip().rstrip(".") for c in story["crit"].rstrip(".").split(";") if c.strip()]
    return items or ["(sin criterios declarados)"]


def find_ficha(history: Path | None, story_id: str) -> Path | None:
    if history is None or not history.is_dir():
        return None
    candidates = [d for d in history.iterdir()
                  if d.is_dir() and d.name.startswith(story_id + "-")]
    with_ficha = [d for d in candidates if (d / "on-course.md").is_file()]
    if not with_ficha:
        return None
    return max(with_ficha, key=lambda d: (d / "on-course.md").stat().st_size)


def build(story: dict, out: Path, history: Path | None, force: bool) -> Path:
    folder = out / (story["id"] + " · " + story["title"])
    if folder.exists() and not force:
        return folder
    folder.mkdir(parents=True, exist_ok=True)
    acs = criteria(story)
    ficha = find_ficha(history, story["id"])

    # 01 — on-course
    if ficha is not None:
        origen = (ficha / "on-course.md").read_text(encoding="utf-8")
        nota = ("> Ficha original copiada de `" + str(ficha) + "/on-course.md`.\n"
                "> No se edita: es el documento de origen.\n")
        # El frontmatter va primero (N01): la nota se inserta después del bloque.
        if origen.startswith("---"):
            cierre = origen.index("\n---\n", 3) + len("\n---\n")
            contenido = origen[:cierre] + "\n" + nota + "\n" + origen[cierre:].lstrip("\n")
        else:
            contenido = origen + "\n" + nota
        (folder / "01-on-course.md").write_text(contenido, encoding="utf-8")
    else:
        lista = "\n".join("- " + c for c in acs)
        (folder / "01-on-course.md").write_text(
            f"""---
id: {story['id']}
doc-type: STORY
reconstruida: true
estado_declarado: {story['state']}
---

# {story['id']} — {story['title']}

> **Sin ficha original.** Lo que sigue se reconstruye del backlog y no sustituye
> a una ficha: si la historia se cierra, hay que crearla.

## Lo que declara el backlog

{story['persona'] or '(sin enunciado)'}

### Criterios

{lista}

### Brecha declarada

{story['gap'] or '(sin brecha)'}

### Evidencia declarada

{story['ev'] or '(sin evidencia)'}
""",
            encoding="utf-8",
        )

    # 02 — protocolo e2e
    filas = "\n".join(
        f"| A{i} | {c[:110]} | observable por API o UI | FAIL si no se cumple |"
        for i, c in enumerate(acs, 1)
    )
    (folder / "02-protocolo-e2e.md").write_text(
        f"""---
story: {story['id']}
runner: "run.mjs (a crear en esta carpeta)"
orden: "1 de 2 — se ejecuta antes del manual"
exit: "0 PASS · 1 FAIL · 2 BLOCKED"
---

# {story['id']} — {story['title']}: protocolo automático end to end

> **Este canal corre primero.** El manual no se ejecuta hasta que este salga `0`.

## Objetivo

Comprobar sin intervención humana los criterios observables. El veredicto es el
código de salida del runner, no la lectura del modelo.

## Aserciones

| ID | Criterio | Observable | Veredicto |
|---|---|---|---|
{filas}

## Precondiciones

- Instancia viva en `API_BASE`.
- Datos y credenciales de prueba disponibles.
- Si falta cualquiera: `exit 2` (BLOCKED). No se degrada a PASS.

## Fixtures

- Se crean con un id reconocible (`e2e-{story['id'].lower()}-...`) y se borran en
  `finally`. Prohibido tocar datos de producción o del seed.

## Ejecución

```bash
python3 """ + "tools/new-evaluation.py" + f""" --help   # andamiaje
node "<esta carpeta>/run.mjs"
echo $?
```

## Evidencia

- `evidence/01/result.json` con el resultado por aserción. Sin secretos ni tokens.

## Limpieza

- El runner borra sus fixtures incluso si falla.
- Si no puede limpiar, `exit 1` y lo declara en el resultado.
""",
        encoding="utf-8",
    )

    # 03 — protocolo manual
    pasos = "\n".join(
        f"""### Paso {i} — AC-{i}

**Instrucción al humano (literal):** «<completar: qué tiene que hacer, con qué
datos y dónde mirar>».

- **Datos:** <correo, contraseña, URL, id>
- **Resultado esperado:** {c}
- **Qué reportar:** texto visible, código HTTP o captura.
- **Decisión del agente:** PASS si coincide; FAIL si difiere; BLOCKED si no se pudo.
"""
        for i, c in enumerate(acs, 1)
    )
    registro = "\n".join(f"| {i} | | | pending |" for i in range(1, len(acs) + 1))
    (folder / "03-protocolo-manual.md").write_text(
        f"""---
story: {story['id']}
ac: [{', '.join('AC-' + str(i) for i in range(1, len(acs) + 1))}]
driver: "agente"
executor: "humano"
orden: "2 de 2 — después del automatizado"
requiere: "run.mjs con exit 0; si el automatizado falla, este protocolo no se ejecuta"
build: "<rama>"
environment: "<entorno>"
seed: "<datos y usuarios>"
---

# {story['id']} — {story['title']}: protocolo manual

## Orden de ejecución

1. **Automatizado** (`02-protocolo-e2e.md`): el runner. Debe salir `0`.
2. **Manual** (este documento): sólo después.

Si el automatizado falla o queda bloqueado, aquí no se ejecuta nada.

## Cómo se dirige

- El agente lee **un paso a la vez** y espera la respuesta antes de seguir.
- No interpreta: si el humano dice «no aparece», es FAIL del paso.
- Si el humano no puede ejecutar el paso, es BLOCKED, no PASS.
- Todo se anota en la tabla de registro antes de seguir.

## Precondiciones verificables

- <completar>

## Pasos

{pasos}
## Registro de la sesión

| Paso | Resultado reportado | Evidencia | Decisión |
|---|---|---|---|
{registro}

## Cierre y firma

- **Ejecutado por (humano):**
- **Dirigido por (agente):**
- **Cuándo:**
- **Entorno:**
- **Resultado manual:** PASS | FAIL | BLOCKED
- **Runner de referencia:** `run.mjs` exit —
""",
        encoding="utf-8",
    )

    # 04 — veredicto
    fa = "\n".join(f"| A{i} | {c[:80]} | pending | |" for i, c in enumerate(acs, 1))
    fm = "\n".join(f"| M{i} | {c[:80]} | pending | |" for i, c in enumerate(acs, 1))
    (folder / "04-veredicto.md").write_text(
        f"""---
story: {story['id']}
estado_declarado: {story['state']}
automatizado: pending
manual: pending
veredicto: pending
---

# {story['id']} — {story['title']}: veredicto

## Regla

`PASS` sólo si **automatizado = PASS** y **manual = PASS**. Cualquier `pending`
deja el veredicto en `pending`; un `FAIL` en cualquiera lo deja en `FAIL`.
La ausencia de runner o de firma no es PASS: es `pending`.

**Orden:** el canal automático se ejecuta primero. Si no sale `0`, el canal manual
no se ejecuta.

## Canal automático

- Runner: `run.mjs` (pendiente de crear).
- Última ejecución: —
- Exit code: —

| ID | Criterio | Resultado | Evidencia |
|---|---|---|---|
{fa}

## Canal manual

- Protocolo: `03-protocolo-manual.md`
- Evidencia: `evidence/NN/manual-<fecha>.md`
- Firma: —

| ID | Criterio | Resultado | Evidencia |
|---|---|---|---|
{fm}

## Hallazgos fuera de alcance

- (usar la bitácora de observaciones del proyecto; no bloquean esta historia)

## Firma del veredicto

- **Automatizado por:**
- **Manual por:**
- **Fecha:**
- **Veredicto final:** pending
""",
        encoding="utf-8",
    )
    return folder


def main() -> int:
    parser = argparse.ArgumentParser(description="Andamiaje del paquete de evaluación (N11).")
    parser.add_argument("--backlog", required=True)
    parser.add_argument("--out", required=True)
    parser.add_argument("--history")
    parser.add_argument("--story")
    parser.add_argument("--force", action="store_true")
    args = parser.parse_args()

    backlog = Path(args.backlog)
    if not backlog.is_file():
        print(f"BLOCKED: no existe {backlog}")
        return 2
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    history = Path(args.history) if args.history else None

    stories = parse(backlog)
    if not stories:
        print(f"BLOCKED: {backlog} no declara historias")
        return 2
    if args.story:
        stories = [s for s in stories if s["id"] == args.story]
        if not stories:
            print(f"BLOCKED: {args.story} no está en {backlog}")
            return 2

    for story in stories:
        folder = build(story, out, history, args.force)
        print(f"ok  {folder.name}")
    print(f"\n{len(stories)} historia(s) andamiada(s) en {out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

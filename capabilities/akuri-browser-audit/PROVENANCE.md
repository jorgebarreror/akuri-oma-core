# Provenance — akuri-browser-audit

## Origen

- Prototipo construido por **Kilo Code** el 2026-10-31 en `/tmp/kilo/pw`
  (descartable): `audit.mjs` + specs JSON + Chrome real, con PASS/FAIL por
  código de salida, capturas por paso y `sha256` de artefactos.
- Idea de frontera tomada de `akuri-manual-protocol` (agente construye, humano
  ejecuta) y corregida aquí: el arnés automatiza la observación, el humano firma
  la aceptación.

## Qué se adaptó

| Pieza | Cambio |
|---|---|
| `tools/audit.mjs` | commit y árbol pineados, probe de setup, `cleanup` en finally, `SKIPPED` tras el primer FAIL, políticas de consola/red/HTTP, `exitCode` en `result.json`, hash del spec |
| `tools/check-audit.py` | nuevo: valida verdict/exit, commit, AC↔paso, hashes, informe y posibles secretos |
| `skills/akuri-browser-audit/SKILL.md` | nuevo: mecanismo para que el agente escriba el spec desde los AC y no improvise |
| `fixtures/` | app estática y specs PASS/FAIL para probar el contrato sin depender de un proyecto |

## Dependencia

- `playwright-core` (MIT) + Chrome del sistema. No descarga navegadores.

## Licencia

MIT. El prototipo es de esta sesión de trabajo; no hay código upstream adicional.

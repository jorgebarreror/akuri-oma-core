---
name: akuri-beta-tester
description: Run a beta test pass over a product as an AI agent, inside a declared sandbox, and prove it with a deterministic protocol. Use when the navigator asks for a beta pass, an exploratory QA round, a regression sweep or a public-surface check before release. Reads the authorization (project ADR + signed plan), refuses any non-local host or missing authorization, starts the app in an isolated state dir, executes one spec per acceptance block with real Chrome, stops at the first blocker, always cleans up, and returns exit 0 (PASS), 1 (FAIL) or 2 (BLOCKED) plus BETA-RUN.md and hashed evidence validated by check-beta.py. The model plans and transcribes; the harness decides. Triggers: beta test, beta tester, prueba beta, pasada de beta, QA exploratorio, regresión, humo, smoke test, pre-release, veredicto beta.
triggers:
  - beta test
  - beta tester
  - prueba beta
  - pasada de beta
  - QA exploratorio
  - regresión
  - humo
  - smoke test
  - pre-release
  - veredicto beta
license: MIT
metadata:
  origin: akuri-oma
  adapted-from: akuri-browser-audit + akuri-workflow
  opencode/autoinvoke: "false"
---

# akuri-beta-tester — el agente prueba, el exit code decide

Un beta tester autónomo es una **excepción declarada** a
`agent-builds-human-runs`, no una costumbre. Solo corre con autorización (ADR del
proyecto + plan firmado), solo dentro de localhost, y solo deja evidencia que
`check-beta.py` puede revalidar.

Protocolo completo: `protocol/BETA-PROTOCOL.md`.

## Precondiciones (si falta una, `BLOCKED`)

1. Existe el **ADR** del proyecto que autoriza el arnés de beta testing con alcance,
   datos, limpieza y veredicto por exit code.
2. Existe el **plan del run** en `.akuri/work/beta/<RUN>/plan.json`, firmado por el
   navigator, con commit, target, hosts, timeout y specs.
3. La capability está **habilitada** y el navigator invocó el skill.
4. El target es **localhost**. Cualquier host remoto aborta el run.
5. No hay credenciales reales ni datos de producción en el sandbox.

## Entradas

- `plan.json` — el contrato del run (`protocol/templates/beta-plan.template.json`).
- Specs de auditoría, uno por bloque de AC (`protocol/templates/beta-spec.template.json`),
  escritos con las reglas de `akuri-browser-audit`.
- `.akuri/on-course.md` o el documento de requisito que fija los AC.
- Commit a probar y política de árbol limpio.

## Procedimiento

1. **Autorizar.** Lee el ADR y el plan; confirma alcance y hosts. Si el ADR no
   menciona beta testing o el host no es local, detente: `BLOCKED`.
2. **Planificar.** Deriva un spec por bloque de AC. Una aserción = un paso = un AC.
   El valor esperado sale del AC, nunca de la lógica bajo prueba.
3. **Levantar el sandbox.** Un comando `start`, un `stateDir` efímero, un
   `readyUrl` local. Sin respuesta en `timeoutMs` → `BLOCKED` con el log.
4. **Ejecutar.** Un spec tras otro. Se detiene en el primer `S1`; el runner marca
   el resto `SKIPPED`. No se agregan pasos fuera del plan.
5. **Evidenciar.** Deja `result.json`, capturas, `app.log` y hashes. Nada de
   secretos: ni tokens, ni contraseñas, ni correos completos.
6. **Limpiar.** Mata el proceso, ejecuta `cleanup`, devuelve el workspace a su
   estado. Limpieza fallida = `FAIL`.
7. **Reportar.** `BETA-RUN.md` con veredicto, commit, specs, hallazgos por
   severidad, límites y limpieza. Transcribe el exit code; no lo interpretes.

## Comandos

```bash
node tools/run-beta.mjs --plan <plan.json> --repo <repo> [--out <dir>] [--exploratory]
python3 tools/check-beta.py <run-dir>
python3 tools/import-beta.py <run-dir> --repo <repo> [--id <RUN>] [--seq 01]
```

`--exploratory` solo autoriza árbol sucio; el run queda marcado como no citable.

Si el repositorio es de solo lectura para el agente, ejecuta el arnés con `stateDir`
en `/tmp`, valida con `check-beta.py` y entrega el `run-dir` al navigator, que lo
importa con `import-beta.py` (revalida y deja la evidencia en
`.akuri/work/beta/<RUN>/`). El veredicto no cambia; solo cambia quién escribe.

## Salida

| Exit | Veredicto | Significado |
|---|---|---|
| 0 | PASS | todos los specs en PASS, sin violaciones de política, limpieza en 0 |
| 1 | FAIL | un paso, una política o la limpieza falló |
| 2 | BLOCKED | falta autorización, host no local, app no responde o spec inválido |

## Límites

- No sustituye la percepción humana: copy, jerarquía y diseño son `S4`.
- No corrige código: reporta y devuelve.
- No opera producción ni bases reales.
- No firma la aceptación; firma el navigator.
- Un flujo que exige un proveedor externo de identidad queda fuera del sandbox y se
  reporta como límite, no se simula.

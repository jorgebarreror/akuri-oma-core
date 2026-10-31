---
name: akuri-browser-audit
description: Convert an acceptance criterion into a deterministic browser audit and run it as a persona. Use when a ficha has UI acceptance criteria that can be observed through the DOM, or when a manual protocol is repeatable and should stop being manual. Writes a JSON spec from the ACs, runs it with real Chrome, asserts each step, stops at the first failure, hashes the evidence and returns exit 0 (PASS), 1 (FAIL) or 2 (BLOCKED). The model writes the spec and transcribes the exit code; it never decides the verdict by reading the screen. Requires an ADR because the harness starts and operates the app and the database. Triggers: auditoría de navegador, browser audit, e2e determinista, prueba de persona, spec de auditoría, evidencia re-ejecutable, UI AC.
triggers:
  - auditoría de navegador
  - browser audit
  - e2e determinista
  - prueba de persona
  - spec de auditoría
  - evidencia re-ejecutable
  - UI AC
license: MIT
metadata:
  origin: kilo-code prototype + akuri-oma
  adapted-by: akuri-oma
  opencode/autoinvoke: "false"
---

# akuri-browser-audit — el runner decide, el modelo transcribe

Una AC de interfaz deja de ser manual cuando se convierte en un spec que un
runner ejecuta con Chrome real, con aserciones y código de salida. Este skill
define cómo escribir ese spec, cómo ejecutarlo y cómo reportar.

## Límite y ADR

El arnés **arranca y opera** la aplicación y la base de datos, algo que
`akuri-manual-protocol` prohíbe al agente. Por eso:

- Solo se activa con la invocación del navigator.
- La ficha (o el proyecto) debe declarar un **ADR** que autorice el arnés y su
  alcance: qué app, qué base, qué datos y qué limpieza.
- El navigator firma la aceptación; el agente no sustituye la firma.
- Lo subjetivo (copy, jerarquía visual, percepción) sigue siendo humano.

## Entradas

De `.akuri/on-course.md` y el protocolo manual:

- Los AC con criterio observable en el DOM.
- Rutas, seed, cuentas y datos de prueba.
- El commit que se va a auditar (árbol limpio).
- La política de correo/BD si aplica (sumidero, `.eml`, consultas).

Si un AC no es observable por DOM/red, no entra en este skill: se queda manual.

## Mecanismo

1. **Deriva aserciones.** Una aserción = un paso = un AC. No improvises pasos
   que no estén en la ficha.
2. **Escribe el spec** en `.akuri/work/audit/<STORY>/spec.json` (o junto al
   runner). Nada de secretos: usa variables de entorno o `vars`.
3. **Ejecuta** el runner con el commit y el árbol limpio.
4. **Lee el código de salida**, no la pantalla: `0` PASS, `1` FAIL, `2` BLOCKED.
5. **Detente en el primer FAIL.** El runner ya marca el resto como `SKIPPED`.
6. **Reporta** `result.json` y `run-*.md`; no los edites a mano.
7. **Limpia** con el bloque `cleanup`, que el runner ejecuta aunque falle un paso.

## Spec

```json
{
  "story": "US-ACC-10-C",
  "baseURL": "http://localhost:4200",
  "acs": ["AC-1", "AC-2"],
  "persona": { "id": "auditor-demo", "storageState": "opcional.json" },
  "viewport": { "width": 1280, "height": 800 },
  "policies": {
    "requireCleanTree": true,
    "failOnConsoleError": true,
    "allowedConsoleErrors": ["ResizeObserver"],
    "allowedFailedRequests": ["favicon"],
    "failOnHttpStatus": 400
  },
  "vars": { "email": "auditor+{{runId}}@example.test" },
  "steps": [
    { "id": "1", "ac": "AC-1", "title": "abrir login", "action": "goto", "path": "/login" },
    { "id": "2", "ac": "AC-1", "title": "escribir correo", "action": "fill", "role": "textbox", "name": "Correo electrónico", "value": "{{email}}" },
    { "id": "3", "ac": "AC-1", "title": "entrar", "action": "click", "role": "button", "name": "Ingresar" },
    { "id": "4", "ac": "AC-1", "title": "panel", "action": "expectText", "role": "heading", "name": "Inicio", "value": "Inicio" }
  ],
  "cleanup": [
    { "id": "c1", "ac": "AC-2", "title": "cerrar sesión", "action": "click", "role": "button", "name": "Salir" }
  ]
}
```

- `acs` declara los AC cubiertos; `check-audit.py` exige que cada uno tenga paso.
- `{{runId}}` aísla los datos de cada run. La limpieza se acota a ese valor.
- `persona` abre un `browserContext` nuevo por run: cookies y `localStorage`
  independientes. `storageState` solo si el flujo lo necesita.

## Acciones

`goto`, `reload`, `fill`, `click`, `press`, `expectText`, `expectValue`,
`expectVisible`, `expectHidden`, `expectUrl`, `wait`, `eval`, `screenshot`.

Localizadores, en este orden: `role` + `name`, `testId`, `selector` CSS estable.
Nada de XPath ni de `wait` arbitrarios si el runner puede esperar solo.

## Contrato de salida

| Exit | Veredicto | Significado |
|---|---|---|
| 0 | PASS | Todos los pasos y las políticas pasan |
| 1 | FAIL | Un paso, la limpieza o una política falla |
| 2 | BLOCKED | Spec, commit, árbol, servidor o navegador no están listos |

Reglas duras:

- Sin `exit 0` no hay PASS, aunque la pantalla “se vea bien”.
- Un error de consola o una petición fallida cuentan salvo allowlist explícita.
- Un árbol sucio es `BLOCKED` (o `--allow-dirty`, y entonces el run no se cita).
- El informe lleva commit, `dirty`, `exit_code`, `spec_sha256` y hashes de
  artefactos.

## Evidencia y secretos

- `result.json`, `run-*.md`, `spec.json` y capturas con `sha256`.
- El informe no lleva tokens, contraseñas ni correos completos; solo hashes y
  valores redactados.
- Un `.eml` o artefacto crudo con credenciales queda fuera del repo, con su
  `sha256` anotado.
- El run es inmutable: si hay que repetir, se crea otro.

## Integración con la ficha

La auditoría se declara como test, no como capa manual:

```yaml
tests:
  - name: auditoría de la pantalla de activación
    ac: AC-1
    level: e2e
    green: {cmd: "node tools/audit.mjs spec.json", exit: 0}
```

Y en `evidence.gates` para que `check.py done` la re-ejecute. Así D02/D03 la
consumen sin tocar el checker.

## Prohibido

- Decidir PASS/FAIL leyendo el DOM o una captura.
- Añadir pasos que no salgan de un AC.
- Ocultar un FAIL cambiando la expectativa.
- Meter tokens o contraseñas en el spec o el informe.
- Arreglar el código desde la auditoría: el auditor reporta, el equipo corrige.

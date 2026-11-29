---
protocol: BETA-TESTING
version: 1.0.0
capability: akuri-beta-tester
status: frozen
scope: AI agent operating as beta tester over an A3 product, inside a declared sandbox
verdicts: PASS | FAIL | BLOCKED
---

# Protocolo de beta testing — el agente prueba, el código de salida decide

Un beta tester no opina: ejecuta el producto como una persona, registra lo observado
y deja evidencia re-ejecutable. El veredicto nunca lo escribe el modelo; lo escribe
el código de salida del arnés.

Este protocolo define **qué autoriza al agente**, **cómo prueba**, **qué evidencia
deja** y **cuándo se detiene**. Se apoya en `akuri-browser-audit` (spec + Chrome real
+ exit 0/1/2) y en `akuri-workflow` (ficha, AC, cierre con evidencia).

## 1. Frontera

`agent-builds-human-runs` prohíbe al agente arrancar o sondear la aplicación. Un
beta tester autónomo **solo puede existir como excepción declarada**, nunca como
costumbre: el proyecto autoriza un arnés concreto, con un alcance concreto, y el
arnés se ejecuta dentro de un sandbox que el runner hace cumplir.

Sin autorización declarada no hay beta test: el run termina `BLOCKED`.

## 2. Los cinco elementos que autorizan

| # | Elemento | Dónde vive | Qué autoriza | Sin él |
|---|---|---|---|---|
| E1 | **ADR del proyecto** | `<repo>/.akuri/docs/adr/ADR-XXXX-beta-tester.md` | arrancar y operar la app y sus datos, con alcance, política de datos y caducidad | `BLOCKED` |
| E2 | **Plan de run firmado** | `<repo>/.akuri/work/beta/<RUN>/plan.json` | este run concreto: commit, target, puertos, hosts, specs, personas | `BLOCKED` |
| E3 | **Capability habilitada** | `~/.akuri/capabilities.json` + capability store | que el sistema puede ejecutar este mecanismo | no se invoca |
| E4 | **Contrato de sandbox** | lo impone `tools/run-beta.mjs` | solo localhost, estado efímero, sin secretos, limpieza obligatoria | `BLOCKED` |
| E5 | **Contrato de evidencia** | lo impone `tools/check-beta.py` | hashes, redacción, veredicto = exit code, AC cubiertos | informe inválido |

E1 y E2 los escribe y firma el humano (navigator). El agente **no se auto-autoriza**:
puede redactar el ADR y el plan, pero el run los **lee** y verifica que existan y
declaren el alcance; no los inventa en memoria.

### 2.1 ADR mínimo

El ADR debe declarar, con palabras verificables:

1. Estado `aceptado` y fecha.
2. Que autoriza un **arnés de beta testing** que arranca y opera la app.
3. El **alcance**: qué app, qué entorno, qué datos, qué queda fuera.
4. **Política de datos**: efímeros, solo desarrollo, nunca producción.
5. **Limpieza** obligatoria y acotada al `runId`.
6. Que el **veredicto es el código de salida**, no la lectura del modelo.
7. Que la **firma del navigator** sigue siendo la aceptación del proyecto.

### 2.2 Plan mínimo

```json
{
  "schemaVersion": 1,
  "run": "BETA-001",
  "target": { "project": "example-flow", "component": "platform", "baseURL": "http://127.0.0.1:41853" },
  "authorization": {
    "adr": ".akuri/docs/adr/ADR-0002-beta-tester.md",
    "approvedBy": "navigator",
    "approvedAt": "2026-10-31",
    "scope": "public-surface",
    "dataPolicy": "ephemeral",
    "networkPolicy": "localhost-only"
  },
  "sandbox": {
    "mode": "local-isolated",
    "stateDir": "/tmp/akuri-beta/BETA-001",
    "allowedHosts": ["127.0.0.1", "localhost"],
    "start": { "cmd": ["..."], "cwd": ".", "readyUrl": "http://127.0.0.1:41853/", "timeoutMs": 30000 },
    "cleanup": []
  },
  "specs": [{ "id": "public-surface", "file": ".akuri/work/beta/BETA-001/specs/public-surface.json" }],
  "policies": { "requireCleanTree": true, "forbidNonLocalHosts": true }
}
```

## 3. Fases

| Fase | Qué pasa | Gate |
|---|---|---|
| P0 Autorizar | se leen E1–E3; se valida alcance y hosts | sin ADR o host no local → `BLOCKED` |
| P1 Planificar | se escribe el plan y un spec por bloque de AC | un spec sin AC declarado no corre |
| P2 Sandbox | se levanta la app en localhost, estado efímero | no responde en `timeoutMs` → `BLOCKED` |
| P3 Ejecutar | specs en orden; se detiene en el primer `S1` | el runner no improvisa pasos |
| P4 Evidencia | `result.json`, capturas, hashes, `app.log` | falta artefacto o hash → informe inválido |
| P5 Veredicto | el exit code agrega: `0` PASS, `1` FAIL, `2` BLOCKED | el modelo transcribe, no decide |
| P6 Limpiar | se mata el proceso y se ejecuta `cleanup` | limpieza fallida → `FAIL` |
| P7 Reportar | `BETA-RUN.md` + handoff | `check-beta.py` debe dar PASS |

## 4. Qué prueba un beta tester

Cuatro capas, en este orden. Una capa que no se puede ejecutar se declara **límite**,
no se simula.

1. **Humo**: la app responde, la ruta raíz resuelve, no hay error de consola no
   declarado.
2. **Superficie pública**: pantallas sin sesión, formularios, validaciones visibles,
   rutas de error, responsive básico.
3. **Flujos autenticados**: persona → login → tarea → resultado observable. Requiere
   datos de prueba dentro del sandbox.
4. **Regresión dirigida**: lo que el cambio toca, más lo que comparte contrato.

Lo subjetivo (copy, jerarquía visual, percepción) **no** es veredicto del agente:
queda como hallazgo `S4` para revisión humana.

## 5. Severidad de hallazgos

| Sev | Significado | Efecto |
|---|---|---|
| `S1` | bloquea el flujo o la evidencia (caída, 500, fuga, limpieza fallida) | detiene el run, `FAIL`/`BLOCKED` |
| `S2` | funcionalidad declarada que no cumple el AC | `FAIL` |
| `S3` | funciona con fricción (mensaje pobre, estado inconsistente, error de consola aislado) | `FAIL` si el AC lo cubre; si no, se reporta |
| `S4` | cosmético o subjetivo | no altera el veredicto; va a revisión humana |

## 6. Contrato de evidencia

Un run es válido cuando:

- Existe `beta-result.json`, `BETA-RUN.md` y `plan.json` en el directorio del run.
- El `verdict` coincide con el `exitCode` (`PASS`=0, `FAIL`=1, `BLOCKED`=2).
- El commit está pineado; un `PASS` con árbol sucio solo es válido como
  **exploratorio** y no se cita como evidencia.
- Cada spec del plan tiene sub-run con `result.json` y `spec.json`.
- Cada AC declarado tiene al menos un paso, y un `PASS` tiene todos sus AC en `PASS`.
- Cada artefacto listado existe y su `sha256` coincide.
- La limpieza se ejecutó y devolvió `0`.
- El informe no contiene tokens, contraseñas ni correos completos.

`check-beta.py` es el gate: `0` informe válido, `1` inválido, `2` faltan archivos.
Un `FAIL` bien documentado también es un informe **válido**.

## 7. Reglas duras

1. **Sin exit 0 no hay PASS**, aunque la pantalla "se vea bien".
2. **Nada de hosts que no sean localhost** en el sandbox. Un target remoto es
   `BLOCKED`, no una excepción.
3. **Sin credenciales reales** dentro del sandbox. Si el flujo las exige, la capa se
   declara fuera de alcance y el run lo reporta como límite.
4. **Sin datos de producción**; todo estado nace y muere en `stateDir`.
5. **Limpieza obligatoria**, incluso si un paso falla.
6. **Una aserción = un paso = un AC.** No se agregan pasos que el plan no declara.
7. **El valor esperado sale del AC**, nunca de la lógica bajo prueba (anti-tautología).
8. **El agente no corrige código** durante un run de beta: reporta y devuelve.
9. **El agente no firma la aceptación**; la firma es del navigator.
10. **Secreto detectado = run abortado.** Se rota y se documenta, no se "redacta"
    después de haberlo escrito.

## 8. Cierre

El run cierra con:

```bash
node tools/run-beta.mjs --plan <plan.json> --repo <repo>
python3 tools/check-beta.py <run-dir>
```

y un `BETA-RUN.md` que declara veredicto, commit, specs, hallazgos, límites y
limpieza. El handoff enlaza el run; el navigator decide si acepta, corrige o
repite. Un run repetido con el mismo commit y el mismo plan debe dar el mismo
veredicto: si no, el defecto está en el spec, no en el producto.

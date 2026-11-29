# akuri-beta-tester

Un agente de IA hace de **beta tester**: prueba el producto dentro de un sandbox
local declarado y deja evidencia que un gate puede revalidar. El veredicto es el
código de salida del arnés, no la lectura del modelo.

```
node tools/run-beta.mjs --plan <plan.json> --repo <repo>  →  0 PASS | 1 FAIL | 2 BLOCKED
python3 tools/check-beta.py <run-dir>                     →  0 válido | 1 inválido | 2 faltan archivos
python3 tools/import-beta.py <run-dir> --repo <repo>      →  importa y revalida en .akuri/work/beta
python3 tools/run_fixtures.py                             →  prueba del mecanismo
```

## Qué añade

| Pieza | Qué hace |
|---|---|
| `protocol/BETA-PROTOCOL.md` | el protocolo: autorización, fases, severidad, evidencia, reglas duras |
| `skills/akuri-beta-tester/SKILL.md` | el mecanismo que sigue el agente |
| `tools/run-beta.mjs` | el arnés: valida autorización y hosts, levanta la app, ejecuta specs, limpia y reporta |
| `tools/check-beta.py` | el gate del informe: hashes, AC, limpieza, veredicto, secretos |
| `tools/import-beta.py` | mueve un run hecho con repo read-only a `.akuri/work/beta` y lo revalida |
| `fixtures/` | app estática y casos PASS/FAIL/BLOCKED sin red |

## Los cinco elementos que autorizan

1. **ADR** del proyecto (`.akuri/docs/adr/`): autoriza el arnés y su alcance.
2. **Plan firmado** (`.akuri/work/beta/<RUN>/plan.json`): este run, este commit.
3. **Capability habilitada**: el sistema declara que puede ejecutar el mecanismo.
4. **Sandbox**: solo localhost, estado efímero, entorno mínimo, limpieza obligatoria.
5. **Evidencia**: hashes, redacción, veredicto = exit code, AC cubiertos.

Sin 1 o 2 el run es `BLOCKED`. Un host remoto también. No hay excepciones
implícitas: la excepción a `agent-builds-human-runs` se declara, no se asume.

## Cómo se usa en un proyecto

1. Copia o referencia `tools/` y escribe un ADR de beta testing.
2. Escribe `.akuri/work/beta/<RUN>/plan.json` (plantilla en `protocol/templates/`).
3. Escribe un spec por bloque de AC con las reglas de `akuri-browser-audit`.
4. Commitea ADR, plan y specs: un `PASS` con árbol sucio solo vale como
   exploratorio y no se cita.
5. Ejecuta el arnés y luego el gate.
6. El navigator firma la aceptación; el agente no.

## Instalación

El runner reutiliza `akuri-browser-audit` (`playwright-core` + Chrome del sistema).
No duplica el navegador:

```bash
export BROWSER_AUDIT_RUNNER=/mnt/PROJECTS/00-AKURI-OMA/capabilities/akuri-browser-audit/tools/audit.mjs
```

Para que OpenCode descubra el skill:

```bash
python3 tools/sync-opencode-skills.py          # copia al canal
python3 tools/sync-opencode-skills.py --check  # detecta drift
```

## Contrato

- Una aserción = un paso = un AC.
- El valor esperado sale del AC, nunca de la lógica bajo prueba.
- El primer `S1` detiene el run; el resto queda sin ejecutar y se declara.
- La limpieza corre aunque falle un paso; si falla, el run es `FAIL`.
- Sin `exit 0` no hay PASS, aunque la pantalla "se vea bien".
- Secretos: ni tokens, ni contraseñas, ni correos completos en la evidencia.

## Límites

- No sustituye la percepción humana (copy, jerarquía, diseño).
- No opera producción ni bases reales.
- Un flujo que exige un proveedor externo de identidad queda fuera del sandbox y
  se reporta como límite, no se simula.
- No corrige código ni firma la aceptación.

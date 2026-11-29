# akuri-browser-audit

Convierte un AC de interfaz en una **auditoría determinista de persona**: un
spec JSON, Chrome real, aserciones por paso y un código de salida que decide.

```
node tools/audit.mjs spec.json --out out   →  0 PASS | 1 FAIL | 2 BLOCKED
python3 tools/check-audit.py out           →  valida informe, hashes y commit
```

## Instalación

El runner usa `playwright-core` y el Chrome del sistema:

```bash
cd tools && npm install
```

No descarga navegadores: `executablePath` apunta a `/usr/bin/google-chrome`
(configurable con `CHROME_PATH`).

## Probar el mecanismo

```bash
bash fixtures/run.sh
```

Levanta un fixture estático, ejecuta el spec que pasa (exit 0), el que falla
(exit 1) y valida ambos informes con `check-audit.py`.

## Usarlo en un proyecto

1. Copia o referencia `tools/audit.mjs` y `tools/check-audit.py`.
2. Escribe `.akuri/work/audit/<STORY>/spec.json` a partir de los AC.
3. Declara un ADR: el arnés arranca/opera la app y la BD.
4. Ejecuta con el commit pineado y el árbol limpio.
5. Declara el comando en la ficha como `tests-integral`/`gates`.

## Contrato

- Una aserción = un paso = un AC.
- `{{runId}}` aísla los datos; `cleanup` corre aunque falle un paso.
- Primer FAIL detiene el run; el resto queda `SKIPPED`.
- Errores de consola y peticiones fallidas cuentan salvo allowlist.
- Sin `exit 0` no hay PASS. El modelo transcribe, no decide.

## Archivos

```
capability.json
plugin.mjs
skills/akuri-browser-audit/SKILL.md   mecanismo para el agente
tools/audit.mjs                       runner
tools/check-audit.py                  validador del run
tools/package.json                    playwright-core
fixtures/                             app + specs PASS/FAIL + run.sh
```

## Límites

- No sustituye la percepción humana (copy, jerarquía, diseño).
- El spec lo escribe un modelo: `check-audit.py` valida estructura y evidencia,
  pero la trazabilidad AC↔paso se revisa al aprobar la ficha.
- El correo y otros efectos de servidor no se ven desde el navegador; se
  verifican con un sumidero, la API o la base, dentro del mismo arnés.

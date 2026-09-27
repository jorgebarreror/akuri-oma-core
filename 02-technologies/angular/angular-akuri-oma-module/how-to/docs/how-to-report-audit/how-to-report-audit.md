# How-to: report an audit

en: Canonical recipe to REPORT a module audit from its `results.json`. Every
orchestrator STEP that invokes a tool uses `--json --out=` to stream results
into the run folder; at the end, STEP 10 REPORT renders the summary.

| es: Receta canónica para REPORTAR una auditoría de módulo a partir de su
results.json. Cada STEP recolecta resultados en el run y el STEP 10 REPORT
genera el resumen.

## Context

en: Run snapshot layout (created by the orchestrator STEP 01):

```
docs/audits/audit-YYYYMMDD-HHMMSS/
  results.json      COLLECTED {tool, status, message}
  audit.summary.md  built by build-audit-summary
  (opcional) gate JSON, ng-test log
```

es: cada run fechado guarda results.json y el resumen audit.summary.md.

## How

en: Objective: emit a truthful, bounded audit report.

| es: Objetivo: emitir un reporte verídico y acotado.

### CHAPTER / STEPS

#### STEP R1 — Collect results

en: Each auditor STEP appends every INVOKE result into
`docs/audits/audit-<ts>/results.json` — one object per tool:
`{ "tool": "<id>", "status": "PASS|FAIL", "message": "..." }`.
Deterministic tools return EXIT 0=PASS, 1=FAIL, 2=special/usage.

es: cada STEP añade su resultado al results.json del run.

#### STEP R2 — Render the summary

```
INVOKE --tool ts-node how-to/docs/how-to-report-audit/tools/build-audit-summary.ts
  --results docs/audits/audit-<ts>/results.json
  --out docs/audits/audit-<ts>/audit.summary.md

COLLECT --severity FAIL si el summary reporta ≥1 FAIL.
```

en: Rendering is deterministic: PASS iff every collected tool PASSED; the exit
code of build-audit-summary is the module-audit verdict (0=pass, 1=fail).

es: PASS solo si todo pasó; el exit del builder es el veredicto.

#### STEP R3 — Prune old runs

```
INVOKE --tool ts-node tools/01-audit-support/prune-old-runs.ts docs/audits --keep 3
```

en: only the latest 3 snapshots survive; older runs are DELETED (never
archived) so docs/audits stays bounded and veridical.

es: solo sobreviven los 3 runs más recientes; se borra lo antiguo.

#### STEP R4 — Emit verdict

```
REPORT: conclusión del CHAPTER 4 del orquestador:
   · run snapshot at docs/audits/audit-<ts>/
   · veredicto PASS/FAIL de build-audit-summary
   · si gate = FAIL → el módulo NO está en producción-ready, se listan fixes.
```

## Definition of done

- CHECK results.json exists and contains one entry per executed tool.
- CHECK build-audit-summary exit 0 when all PASS (1 when any FAIL).
- CHECK docs/audits contains at most 3 run snapshots.

## Finished

| es: finished — reporte emitido y acotado.
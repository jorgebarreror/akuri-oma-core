# How-to: report an audit

en: Canonical recipe to REPORT a page/layout audit run from its collected
results. Each gate run produces a dated snapshot; the summary is rendered and
the gate verdict is persisted.

| es: Receta canónica para REPORTAR una auditoría de página: resumen del run y
veredicto del gate.

## Context

en: Run snapshot layout:

```
docs/audits/audit-YYYYMMDD-HHMMSS/
  results.json      COLLECTED {tool, domain, status, message}
  00-summary.md     built by build-audit-summary
```

es: cada run fechado guarda results.json (con dominio structure|design) y el
00-summary.md generado por build-audit-summary.

## How

en: Objective: emit a truthful, bounded audit report with the two-area verdict.

| es: Objetivo: emitir un reporte verídico y acotado con veredicto por área.

### CHAPTER / STEPS

#### STEP R1 — Collect results

en: Each gate STEP appends `{ "tool", "domain": "structure"|"design", "status":
"PASS|FAIL|WARN", "message" }` into `docs/audits/audit-<ts>/results.json`.
Deterministic tools return EXIT 0=PASS, 1=FAIL, 2=usage.

es: cada STEP añade su resultado al results.json del run.

#### STEP R2 — Render the summary

```
INVOKE --tool node how-to/docs/how-to-report-audit/tools/build-audit-summary.ts
  --run docs/audits/audit-<ts> --page <page> [--areaA PASS|FAIL] [--areaB PASS|FAIL]

COLLECT --severity FAIL si alguna área reporta FAIL.
```

en: Rendering is deterministic: an area is PASS only when it has ZERO FAIL and
ZERO WARN. The exit code of build-audit-summary is the page-audit verdict
(0=pass, 1=fail). The [--areaA/--areaB] flags override the derived verdict.

es: Un área es PASS solo con 0 FAIL y 0 WARN; el exit del builder es el
veredicto. Los flags overridean el derivado.

#### STEP R3 — Prune old runs

```
INVOKE --tool node tools/dist/06-report/prune-audits.js <page>/docs/audits [--max 3]
```

en: only the latest 3 snapshots survive; older runs are ARCHIVED under
`_archive/legacy-audit-archive/` (never deleted), keeping docs/audits bounded.

es: solo sobreviven los 3 runs más recientes; los antiguos se archivan (nunca
se borran) bajo _archive/legacy-audit-archive/.

#### STEP R4 — Emit verdict

```
REPORT: conclusión del gate:
   · run snapshot at docs/audits/audit-<ts>/
   · veredicto ÁREA A + ÁREA B de build-audit-summary
   · si alguna área = FAIL → la página/layout NO está producción-ready.
```

## Definition of done

- CHECK results.json exists and contains one entry per executed tool (domain set).
- CHECK build-audit-summary exit 0 when both areas PASS (1 when any FAIL/WARN).
- CHECK docs/audits contains at most 3 snapshots + archive.

## Finished

| es: finished — reporte emitido y acotado.
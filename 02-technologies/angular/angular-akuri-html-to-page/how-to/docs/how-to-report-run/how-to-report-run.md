# How-to: report a conversion run

en: Writes a dated snapshot of an HTML→OMA conversion under
`<pageRoot>/docs/reports/report-<ts>/`, verifies it and keeps the folder bounded.

| es: Escribe un snapshot fechado del run de conversión, lo verifica y acota la carpeta.

## How

```
INVOKE --tool ts-node how-to/docs/how-to-report-run/tools/build-run-summary.ts --page-root <abs> --gate-pass=true
INVOKE --tool ts-node tools/04-report/check-run-summary.ts <abs>
INVOKE --tool ts-node tools/04-report/prune-runs.ts <abs> [--max=3]
```

`00-summary.md` cubre STEP 01..06. Los runs viejos se archivan en
`_archive/legacy-report-archive/` (nunca se borran).

## Definition of done

- `check-run-summary` exit 0.
- `prune-runs` mantiene ≤3 runs.

| es: finished — reporte fechado y acotado.

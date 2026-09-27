# How-to: HTML → página Akuri-OMA

en: Canonical recipe to convert an HTML/CSS/JS page into a page that the mechanism
`angular-akuri-oma-page` audits (ÁREA A structure + ÁREA B design). Two builders:
`analyze-html` (plan/propuesta) and `build-html-page` (página). Both are idempotent
(`--action create|audit|fix`).

| es: Receta canónica HTML/CSS/JS → página OMA. Dos builders: `analyze-html` (plan) y
`build-html-page` (página). Idempotentes.

## Context

Anclas que aporta el usuario:

| Ancla | Flag | Qué es |
|---|---|---|
| Entrada | `--html` | archivo o carpeta `html+css+js` |
| Módulo | `--module-root` | carpeta que posee `<module>.routes.ts`; la página va a `<module-root>/pages/<page>` |
| Design system | `--design-system` | ruta al DS (copia del A3 real) |
| api-sdk | `--api-sdk` | ruta al cliente tipado (contacto único al backend) |
| Página | `--page` | slug kebab |
| Layout | `--layout` | layout de la cadena de montaje (default `main-layout`) |

## How

### STEP P1 — Analizar (propuesta)

```
INVOKE --tool ts-node how-to/cross-cutting/how-to-html-to-page/tools/analyze-html.ts
  --html <p> --module-root <abs> --design-system <abs> --api-sdk <abs> --page <kebab>
```

Escribe `docs/proposal/integration.plan.json` (contrato) y `proposal.md`. Detecta
secciones estructurales, mapea tags → `ds-*`, extrae modelos/mock e i18n.

### STEP P2 — Construir

```
INVOKE --tool ts-node how-to/cross-cutting/how-to-html-to-page/tools/build-html-page.ts
  --html <p> --module-root <abs> --design-system <abs> --api-sdk <abs> --page <kebab>
  [--layout=main-layout] [--action=create|audit|fix]
```

Genera orquestador (`page.ts`), integrator con la cadena
`ds-container kind=page → container → row → section`, secciones tontas, `business/`
(state signals + data mock⇄api-sdk + models), i18n, docs y el wire lazy en
`<module>.routes.ts`.

### STEP P3 — Gate

```
INVOKE --tool ts-node tools/03-run-gate/run-html-to-page.ts --page-root <moduleRoot>/pages/<page>
```

Delega en `angular-akuri-oma-page`: ÁREA A (structure) + ÁREA B (design). Debe dar
`PASS — FAILs=0, WARNs=0` en ambas.

### STEP P4 — Report

```
INVOKE --tool ts-node how-to/docs/how-to-report-run/tools/build-run-summary.ts --page-root <abs> --gate-pass=true
INVOKE --tool ts-node tools/04-report/check-run-summary.ts <abs>
INVOKE --tool ts-node tools/04-report/prune-runs.ts <abs>
```

## Cambiar mock → backend real

En `business/data/<page>.data.service.ts` poner `readonly useMock = false;`. El state y
las secciones no cambian: el contrato (modelo tipado) es el mismo.

## Definition of done

- `check-input` exit 0 (anclas presentes).
- `check-proposal` exit 0 (plan = contrato, DS en catálogo).
- gate `angular-akuri-oma-page` ÁREA A + ÁREA B exit 0 (0/0).
- snapshot fechado en `docs/reports/report-<ts>/` (≤3, prune).

| es: finished — página creada y verificada por el gate A+B.

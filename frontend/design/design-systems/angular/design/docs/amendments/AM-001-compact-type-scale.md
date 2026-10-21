# AM-001 — Escala tipográfica compacta canónica

> Amendment: AM-001 · Date: 2026-09-08 · Status: APPROVED · File: design/docs/amendments/
> Targets: spec `frontend-lient-specification-ui.md` §12 · Registered divergence — never silent.

## Decisión

La **escala compacta** declarada por la directiva de cliente del 2026-09-05 es el estándar
canónico del sistema de diseño:

| Rol | Desktop | Mobile (≤640px) |
|---|---|---|
| body | 12px (`--ds-text-body: 0.75rem`) | 10px (`0.625rem`) |
| caption / small / label / button | 10px (`0.625rem`) | 9px (`0.5625rem`) |
| large | 12px (`0.75rem`, alineado a la escala) | 10px (`0.625rem`) |

## Justificación

- `frontend-lient-specification-ui.md:303` pedía "body ≥16px / captions ≥14px".
- `tokens/primitives/typography.css:21-23` documentaba la directiva compacta del cliente
  (2026-09-05): "standard text 12px, secondary 10px (desktop); 10/9px on mobile".
- Ambas convivían en silencio. Regla OMA: el DS construye la directiva operativa más reciente
  del cliente (compacta) y registra la divergencia como amendment — nunca en silencio.

## Efecto

- `--ds-text-large` alineado de 13px → 12px (sin consumidores tras verificación 2026-09-08).
- La escala display (32→20px) y headings (18→12px) **no cambian**: jerarquía de contenido
  deliberada que convive con la escala de cuerpo compacta.
- Cualquier componente que hardcodee 13px+ inherita del token y se corrige solo.

## Alcance / no-alcance

- Aplica a tokens de texto en `primitives/typography.css`.
- NO altera la spec §12 en su redacción original; este documento es su registro de divergencia.
- Revisar en la siguiente renovación del spec si el cliente revierte la directiva compacta.

<!-- end -->
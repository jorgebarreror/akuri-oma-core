# Provenance

- **Origen:** Akuri-OMA (A1), 2026-10-31.
- **Compone mecanismos existentes, no los copia:**
  - `akuri-browser-audit` (MIT, Akuri-OMA) — spec, Chrome real, exit 0/1/2, hashes.
  - `akuri-workflow` (MIT, adaptado de `nschurmann/hola-ai@8601ef5`) — ficha, AC,
    cierre con evidencia y frontera `agent-builds-human-runs`.
- **Añadido en esta capability:** el protocolo `BETA-PROTOCOL@1.0.0`, el arnés de
  sandbox (`run-beta.mjs`), el gate del informe (`check-beta.py`) y los cinco
  elementos de autorización.
- **Licencia:** MIT.
- **Sin dependencias nuevas:** reutiliza `playwright-core` y el runner de
  `akuri-browser-audit`; el resto es Node y Python estándar.

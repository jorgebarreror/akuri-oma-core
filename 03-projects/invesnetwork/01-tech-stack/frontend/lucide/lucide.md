# Tech-Stack — Lucide (library, frontend)

> File: 01-tech-stack/frontend/lucide/lucide.md
> Produced by: how-to-write-a-tech-stack.template.md
> Level: L3

Fill this form to produce a conforming tech-stack artifact.

## Fields

1. **technology** — the implementation actually used
   - `library.lucide` — Lucide, the icon set (library; lives in the layer that uses it — frontend). Consumed via `@lucide/angular` or the OmaIconComponent/icon-registry in the design-system.

2. **major-version** — real version read from the repo
   - **No explicit version** (case 1): lucide-icons follow the icon set release without a
     declared package major in the repo's `package.json`; it is consumed as part of the design-system
     icon registry. File named `lucide.md`.

3. **layer** — persistence | backend | frontend
   - frontend (library consumed by the Angular surfaces).

4. **scope-role** — what this technology is FOR
   - Icon set for labels, menus, and launcher cards (Passport launcher) across the surfaces.

5. **capabilities** — what features may rely on it providing
   - Named lucide icons, `LucideXxx` + `provideLucideIcons`, integrated via the design-system icon registry.

6. **depends-on** — dependency registry
   - `frontend.angular.shared-lib` (design-system icon registry).

7. **canonical-files** — the technology-native file inventory (whitelist)
   - `@lucide/angular` entries in `package.json`, icon-registry module in the design-system.

8. **compliance** — the rule bricks that govern this tech, grouped per layer
   - frontend: lucide-angular (standalone, signal), design-system-icon-registry, no direct icon imports outside the registry where required.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).
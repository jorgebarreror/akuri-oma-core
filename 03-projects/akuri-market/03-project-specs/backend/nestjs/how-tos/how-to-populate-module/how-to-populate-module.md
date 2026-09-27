# How-To — Populate a Module

> File: 03-project-specs/backend/nestjs/how-tos/how-to-populate-module/how-to-populate-module.md
> Fills a scaffolded module progressively. Moves the module along its lifecycle (scaffold → populate → mature) WITHOUT placing anything not required by a declared feature.

## preconditions (ALL must hold)
- The module is already scaffolded (how-to-create-module done). — MUST
- A declared feature/functionality requires the element to be added (rule 10: nothing beyond scope). — MUST

## steps
1. Read the governing feature/functionality to know exactly which elements are needed.
2. Add each required element in dependency order (domain → ports → use-cases → adapters → controllers → tests → docs), using its own how-to.
3. Do NOT add speculative elements, placeholder services, or anything a feature does not request. — rather leave it empty than over-add.

## gate
Run the co-located check per added element. A populated module passes each element's gate; a "nothing beyond scope" review confirms no orphan/extra element exists.
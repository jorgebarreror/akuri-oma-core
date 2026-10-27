# angular-base

Neutral Angular conventions shared by every `angular` variant: kebab-case file
names, a TYPE suffix on every `@Component` file, feature folders named by their
feature (never by the file type) and optimized/accessible images (`ngSrc` + `alt`).

- Ruleset: [`rulesets/angular-naming.ruleset.md`](rulesets/angular-naming.ruleset.md)
- Rules: `component-filename-kebab-case`, `component-file-suffix`,
  `folder-feature-not-type`, `no-raw-img`.
- Never declared by a project; the variants incorporate it with `includes`.

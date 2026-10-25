# MVC — concept, not a pack

MVC here is a **concept**, not a composable pack. It has no `pack.yaml`, no
`barrel.yaml`, no rules, no rulesets and no gates. It is not composed into a project
and it is not audited.

- Concept doc: `methodologies/general/architecture-patterns/structural/mvc.md`
- Explanation: `01-principles/mvc.md`
- Patterns: `03-patterns/front-controller.md`, `03-patterns/controller-service-view.md`

Enforcement lives in the PHP pack, because its gates only understand PHP:
`languages/php` ships the `php-mvc` ruleset, and each rule cites this concept
through `basis:`.

A rule that can only be checked with one technology belongs to that technology's pack.

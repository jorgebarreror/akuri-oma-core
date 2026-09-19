# Rule — Everything in English

> Level: L1 · Category: transversal · Scope: every artifact and every line the system produces.

The system is written in English. Code, identifiers, strings, comments, and
documentation are English by default. Bilingual text is allowed only where it is
explicitly needed, and only in the declared `en: | es:` form.

- Code (identifiers, names, strings): English. — MUST
- Comments: English. — MUST
- Documentation: English by default. — MUST
- A bilingual note is written `en: <text> | es: <text>` on a single line, the
  Spanish part after the ` | ` separator. — MUST
- A language other than English MUST NOT appear outside an `en: | es:` slot. — MUST NOT

Example of a bilingual note:

```
en: The manifest is the source of truth. | es: El manifest es la fuente de verdad.
```

Bilingual slots are reserved for the rare places a dual text is required (a key
definition, a client-facing note). Programmers read English; do not translate what
does not need translating.
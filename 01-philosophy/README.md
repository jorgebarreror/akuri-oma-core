---
file: README.md
doc-type: PHILOSOPHY
level: A1
area: adl-engine
position: 1
title: ENGINE_PHILOSOPHY
summary: The four beliefs behind akuri-adl — the design is data, one wide
  vocabulary, the Design Plan as the single adapter interface, and the norm gate
  as the only judge of validity.
---

# ENGINE PHILOSOPHY

## CHAPTER 1: THE FOUR BELIEFS

### SECTION 01-THE-DESIGN-IS-DATA

WRITE INFO: a page is described as a sketch — structure and intent, never
literals. Nothing is hardcoded: every leaf carries `bind=` (data) or `use=` (a
reusable component). The design system is selected by `THEME | ds=`.

### SECTION 02-ONE-WIDE-VOCABULARY

WRITE INFO: few words, wide meaning, adapted by arguments — the same discipline
as the akuri-oma pseudocode language. Blocks describe the shell and the body;
leaves carry the content; directives carry the intent.

### SECTION 03-THE-PLAN-IS-THE-INTERFACE

WRITE INFO: the engine compiles a sketch into a **renderer-agnostic Design
Plan**. Technology adapters consume the Plan, never ADL. This is why one sketch
serves every frontend.

### SECTION 04-THE-GATE-DECIDES

WRITE INFO: validity is not an opinion. The deterministic checker (`adl check`,
norms N01…N11) decides, never the author. A consumer wires that checker as a
tool; it never re-implements the rules.

## CHAPTER 2: WHAT THIS ENGINE IS NOT

WRITE INFO: the engine does not render, does not know HTML/CSS/DOM, and does not
own the design system, the data or the target project. It parses, checks and
plans — and only that.

---
file: nested-containers-and-siblings.md
doc-type: PATTERN
level: L3
area: A2
position: 6
title: PATTERN_NESTED_CONTAINERS_AND_SIBLINGS
summary: The container spine — page → area → row|block → section → subsection → content —
  rendered with DsContainer kind=; containers position, sections contain.
category: architecture
---

# PATTERN — nested-containers-and-siblings (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: structure is uniform and addressable: the same spine everywhere, one kind per
node.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=NESTED_CONTAINERS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=OPT_IN_STYLING.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-THE-SHAPE

WRITE INFO: exactly one `kind="page"`; areas named by role; containers position (row,
grid), sections contain. Nothing lives outside a section.

```tsx
<DsContainer kind="page">
  <DsContainer kind="area" name="body">
    <DsContainer kind="row">
      <DsContainer kind="section">
        <Hero />
      </DsContainer>
    </DsContainer>
  </DsContainer>
</DsContainer>
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pattern holds when `page-container-single`, `container-kind-declared` and
`area-role-named` pass.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.

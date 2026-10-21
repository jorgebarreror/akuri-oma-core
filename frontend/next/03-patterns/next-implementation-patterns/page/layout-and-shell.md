---
file: layout-and-shell.md
doc-type: PATTERN
level: L3
area: A2
position: 2
title: PATTERN_LAYOUT_AND_SHELL
summary: The Next.js layout — the shell that owns the app chrome and wraps every nested
  page; a page never reimplements it.
category: architecture
---

# PATTERN — layout-and-shell (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the shell (`layout.tsx`) is the only artifact that renders the chrome; pages
fill it.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=TWO_LAYERS (layout · page).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-THE-SHAPE

WRITE INFO: the shell is `app/**/layout.tsx`; the page is `page.tsx` inside it, received
as `children`. A page never renders the chrome.

```tsx
// app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme-mode="light">
      <body>{children}</body>
    </html>
  );
}
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pattern holds when `page-shape` finds no shell code inside a page.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.

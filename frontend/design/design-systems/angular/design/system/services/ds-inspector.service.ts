import { Injectable, inject, PLATFORM_ID, effect } from '@angular/core';
import { isPlatformBrowser, DOCUMENT } from '@angular/common';
import { FabService } from './fab.service';

/**
 * DsInspectorService — visual overlay that highlights the structural hierarchy
 * (page 1 → container 2 → row|block 3 → section 4 → subsection 5 → content 6)
 * directly in the browser, driven by FabService state, across TWO INDEPENDENT
 * PLANES:
 *   - LAYOUT plane  → the app shell (header/body/footer/aside + their structure)
 *   - PAGE plane    → the rendered page ([data-container="page"], below the layout in Z)
 * Each plane has its own per-level toggles; the planes live in DIFFERENT Z bands
 * (page below layout; within a plane: page < container < row|block < section <
 * subsection < content).
 * Globals: with-colors, structural-error detection.
 *
 * Injecting CSS once, then toggling classes on <html> (cheap, reactive).
 */
const INSPECTOR_STYLE_ID = 'ds-inspector-styles';

@Injectable({ providedIn: 'root' })
export class DsInspectorService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly fabSvc = inject(FabService);

  constructor() {
    if (!this.isBrowser) return;

    effect(() => {
      // Reading the signals subscribes this effect to every state change
      const p = this.fabSvc.inspector();
      const on = this.fabSvc.designMode();
      const plane = this.fabSvc.activePlane();
      if (on) {
        this.injectStyles();
        this.scan();
        this.attachElementToggles();
      } else {
        this.removeStyles();
        this.detachElementToggles();
      }
      void p;
      void plane;
    });
  }

  /** Force a re-scan (call after DOM mutations if MutationObserver is undesired). */
  rescan(): void {
    if (this.isBrowser && this.fabSvc.designMode()) this.scan();
  }

  private injectStyles(): void {
    if (this.document.getElementById(INSPECTOR_STYLE_ID)) return;
    const style = this.document.createElement('style');
    style.id = INSPECTOR_STYLE_ID;
    style.textContent = this.buildCss();
    this.document.head.appendChild(style);
  }

  /** Build the design-mode overlay CSS for the two independent planes (layout | page). */
  private buildCss(): string {
    const planes = [
      // layout = the app shell (display + its areas): everything EXCEPT the page
      // canvas and its subtree; page = the page canvas itself AND its subtree.
      // zBase: page band 10.., layout band 50.. — the PAGE lives BELOW the LAYOUT.
      { id: 'layout', zBase: 50, label: 'LAYOUT' },
      { id: 'page', zBase: 10, label: 'PAGE' },
    ];
    // Canonical levels of the UNIFIED ds-container (2-digit tree): display(10)
    // page(20) area(30) row|block(31|32) section(40) subsection(41) content(50).
    // The primitive emits data-container="<kind>" and data-name="<name>"; every
    // structural element is a ds-container. `display` is the LAYOUT-ONLY root
    // that wraps the router-outlet and hosts the FAB.
    const levels = [
      { level: 'display', sels: ['[data-container="display"]'], colorVar: '--ds-designmode-level-display', surfaceVar: '--ds-designmode-level-display-surface', z: 0, tagPos: 'top:0.5rem; left:0.5rem;', tagPad: '1px 8px', contentVar: 'attr(data-name) " " attr(data-container)' },
      { level: 'page', sels: ['[data-container="page"]'], colorVar: '--ds-designmode-page-border', surfaceVar: '--ds-designmode-page-surface', z: 0, tagPos: 'top:0.5rem; right:0.5rem;', tagPad: '1px 8px', contentVar: 'attr(data-name) " " attr(data-page) " " attr(data-container)' },
      { level: 'area', sels: ['[data-container="area"]'], colorVar: '--ds-designmode-level-area', surfaceVar: '--ds-designmode-level-area-surface', z: 1, tagPos: 'top:0.5rem; left:50%; transform:translateX(-50%);', tagPad: '1px 8px', contentVar: 'attr(data-name) " " attr(data-container)' },
      { level: 'row', sels: ['[data-container="row"]'], colorVar: '--ds-designmode-level-row', surfaceVar: '--ds-designmode-level-row-surface', z: 2, tagPos: 'top:0.5rem; right:0.5rem;', tagPad: '1px 4px', contentVar: 'attr(data-name) " " attr(data-container)' },
      { level: 'block', sels: ['[data-container="block"]'], colorVar: '--ds-designmode-level-block', surfaceVar: '--ds-designmode-level-block-surface', z: 2, tagPos: 'top:0.5rem; left:0.5rem;', tagPad: '1px 4px', contentVar: 'attr(data-name) " " attr(data-container)' },
      { level: 'section', sels: ['[data-container="section"]'], colorVar: '--ds-designmode-level-section', surfaceVar: '--ds-designmode-level-section-surface', z: 3, tagPos: 'top:0.5rem; left:0.5rem;', tagPad: '1px 8px', contentVar: 'attr(data-name) " " attr(data-container)' },
      { level: 'subsection', sels: ['[data-container="subsection"]'], colorVar: '--ds-designmode-level-subsection', surfaceVar: '--ds-designmode-level-subsection-surface', z: 4, tagPos: 'top:0.5rem; left:50%; transform:translateX(-50%);', tagPad: '1px 8px', contentVar: 'attr(data-name) " " attr(data-container)' },
    ];

    let css = `/* DS INSPECTOR — two independent planes (layout ABOVE page) */
      html[data-theme] [data-container] { position: relative; }`;

    for (const plane of planes) {
      // Plane scoping: `display` (10) is LAYOUT-ONLY (the layout root that wraps the
      // outlet and hosts the FAB) and `page` (20) is PAGE-ONLY (the routed page
      // canvas). The LAYOUT plane matches every structural element except the
      // page canvas and anything inside it; the PAGE plane matches the page
      // canvas itself (the `page` level) and everything rendered inside it.
      const selOf = (sel: string, cls: string) => plane.id === 'page'
        ? sel === '[data-container="page"]'
          ? `html.${cls}[data-theme] [data-container="page"]`
          : `html.${cls}[data-theme] [data-container="page"] ${sel}`
        : `html.${cls}[data-theme] ${sel}:not([data-container="page"]):not([data-container="page"] *)`;
      for (const lvl of levels) {
        const cls = 'ds-inspector-' + plane.id + '-' + lvl.level;
        const z = plane.zBase + lvl.z;
        const gated = lvl.sels.map((sel) => selOf(sel, cls)).join(',\n      ');
        css += `
      /* ${plane.label} — ${lvl.level} (z ${z}) */
      ${gated} {
        outline: 2px solid var(${lvl.colorVar}) !important;
        outline-offset: 1px;
        background-color: var(${lvl.surfaceVar}) !important;
        border-radius: 0 !important;
        z-index: ${z};
        position: relative;
      }
      ${gated}::before {
        content: '${plane.label[0]}: ' ${lvl.contentVar};
        display: inline-block; width: max-content; left: auto;
        position: absolute; ${lvl.tagPos}
        font: 9px/1 monospace; color: var(--ds-designmode-tag-on); background: var(${lvl.colorVar});
        padding: ${lvl.tagPad}; border-radius: 3px; z-index: 10000;
        pointer-events: none; white-space: nowrap;
      }`;
      }

      // CONTENT — the innermost blocks (highest level of this plane). Content is
      // BOTH the `content` kind ([data-container="content"], the canonical leaf)
      // AND any non-container block still left inside sections/subsections
      // (incl. .ds-container-content). No marker is invented: a content block is
      // either the `content` container or whatever is NOT a container.
      const contentCls = 'ds-inspector-' + plane.id + '-content';
      const notStructural = ':not([data-container])';
      // Sections render content through the layout-transparent
      // .ds-container-content wrapper (display:contents → no box), so the real
      // content are its direct non-structural children. The `content` KIND is
      // itself the block — matched directly.
      const contentHosts = [
        { sel: '[data-container="section"]', viaContents: true },
        { sel: '[data-container="subsection"]', viaContents: true },
        { sel: '[data-container="content"]', viaContents: false },
      ];
      // Content is reached through the host selector ONLY once (selOf already
      // scopes to the section/subsection): sections render it through the
      // layout-transparent .ds-container-content wrapper (display:contents → no box).
      // A <form> is a STRUCTURAL wrapper (it only groups ds-containers), never
      // content itself: it is excluded so each section/subsection keeps its own
      // content control (the form's fields are content of their subsection).
      const contentPath = (viaContents: boolean) =>
        viaContents
          ? `> .ds-container-content > ${notStructural}:not(form)`
          : `> ${notStructural}:not(form)`;
      const contentTargets = contentHosts.map((h) => `${selOf(h.sel, contentCls)} ${contentPath(h.viaContents)}`).join(',\n      ');
      css += `
      /* ${plane.label} — content (innermost rendered blocks, highest level).
         Paint ONLY an outline: no positioning, so absolutely-positioned content
         (decorative layers, overlays) is never pulled back into the flow. */
      ${contentTargets} {
        outline: 1px dashed var(--ds-designmode-muted) !important;
      }`;
      // content GHOSTED until the "content" toggle is ON: the structural layers
      // keep their REAL size and the page NEVER shifts. The content is hidden IN
      // PLACE — text via a transparent color, child elements via `visibility`
      // (space preserved) — and the element's own box is drawn with an `outline`
      // (NO ::after / NO position, so absolute content stays absolute). Replaced
      // elements (img/video/…) cannot hide their inner rendering, so they dim.
      const hideCls = 'ds-inspector-' + plane.id + '-hide-content';
      const hideTargets = contentHosts.map((h) => `${selOf(h.sel, hideCls)} ${contentPath(h.viaContents)}`).join(',\n      ');
      css += `
      ${hideTargets} {
        color: transparent !important;
        background: transparent !important;
        box-shadow: none !important;
        outline: 1px dashed var(--ds-designmode-muted) !important;
      }
      ${hideTargets} > * {
        visibility: hidden;
      }
      ${hideTargets}:is(img, video, canvas, iframe) {
        opacity: 0.12 !important;
      }`;
    }

    css += `
      /* Structural errors (red dashed) */
      html.ds-inspector-show-errors [data-container=""] {
        outline: 3px dashed var(--ds-designmode-error) !important; outline-offset: 2px;
      }
      .ds-inspector-error-missing {
        outline: 3px dashed var(--ds-designmode-error) !important; outline-offset: 2px; position: relative;
      }
      .ds-inspector-error-missing::before {
        content: '⚠ MISSING data-*';
        position: absolute; top: -18px; left: 0;
        font: 9px/1 monospace; color: var(--ds-designmode-tag-on); background: var(--ds-designmode-error);
        padding: 1px 5px; border-radius: 3px 3px 0 0; z-index: 10000;
        pointer-events: none; white-space: nowrap;
      }
      .ds-inspector-error-loose {
        outline: 2px solid var(--ds-designmode-error) !important;
        outline-offset: 2px;
        box-shadow: 0 0 0 2px var(--ds-designmode-error), 0 0 8px color-mix(in oklab, var(--ds-color-state-danger) 50%, transparent) !important;
        position: relative;
      }
      .ds-inspector-error-loose::after {
        content: '⚠ outside section';
        position: absolute; top: -18px; right: 0;
        font: 9px/1 monospace; color: var(--ds-designmode-tag-on); background: var(--ds-designmode-error);
        padding: 1px 5px; border-radius: 3px 3px 0 0; z-index: 10000;
        pointer-events: none; white-space: nowrap;
      }
      .ds-inspector-hardcoded-color {
        outline: 2px solid var(--ds-designmode-error) !important;
        outline-offset: 2px;
        box-shadow: 0 0 0 2px var(--ds-designmode-error), 0 0 8px color-mix(in oklab, var(--ds-color-state-danger) 50%, transparent) !important;
        position: relative;
      }
      .ds-inspector-hardcoded-color::after {
        content: '⚠ hardcoded color';
        position: absolute; top: -18px; right: 0;
        font: 9px/1 monospace; color: var(--ds-designmode-tag-on); background: var(--ds-designmode-error);
        padding: 1px 5px; border-radius: 3px 3px 0 0; z-index: 10000;
        pointer-events: none; white-space: nowrap;
      }

      /* ── WITH COLORS (global): x-ray of the whole structure ──
         Default (colors OFF) paints only the levels you toggled, each with a
         solid marked border + surface tint + label. "With colors" turns on a
         global x-ray: EVERY structural element becomes visible at once, with a
         DASHED border (per level color) and a very transparent surface. */
      ${levels.map((lvl) => lvl.sels.map((sel) => `html.ds-inspector-show-colors[data-theme] ${sel}`).join(',\n      ')).join(',\n      ')} {
        outline: 1.5px dashed var(--ds-designmode-muted) !important;
        outline-offset: 0px;
        background-color: color-mix(in oklab, var(--ds-designmode-muted) 8%, transparent) !important;
        border-radius: 0 !important;
      }
      html.ds-inspector-show-colors[data-theme] [data-container="page"] {
        outline: 1.5px dashed var(--ds-designmode-page-border) !important;
        outline-offset: 0px;
        background-color: color-mix(in oklab, var(--ds-designmode-page-surface) 8%, transparent) !important;
        border-radius: 0 !important;
      }

      /* ── Per-element design toggles ──
         Each structural element carries data-ds-inspect="<level>". When design
         mode is ON a permanent badge shows its level; clicking the element
         toggles THAT element's visibility (ds-inspector-hidden). */
      [data-ds-inspect] {
        position: relative;
      }
      [data-ds-inspect].ds-inspector-hidden {
        display: none !important;
      }

      /* ── Plane focus (LAYOUT vs PAGE) ── EXCLUSIVE visibility ──
         The ACTIVE plane is shown; the OTHER plane is hidden with
         visibility (NOT display:none) so it keeps its position + space.
         Semantics of the classes (set in fab.service applyToDOM):
           ds-inspector-dim-layout  → hide LAYOUT structural elements, force PAGE visible.
           ds-inspector-dim-page    → hide PAGE subtree (it keeps its space). */
html.ds-inspector-dim-layout [data-container="display"]:not([data-container="page"]):not([data-container="page"] *),
html.ds-inspector-dim-layout [data-container="area"]:not([data-container="page"]):not([data-container="page"] *),
html.ds-inspector-dim-layout [data-container="row"]:not([data-container="page"]):not([data-container="page"] *),
html.ds-inspector-dim-layout [data-container="block"]:not([data-container="page"]):not([data-container="page"] *),
html.ds-inspector-dim-layout [data-container="section"]:not([data-container="page"]):not([data-container="page"] *),
html.ds-inspector-dim-layout [data-container="subsection"]:not([data-container="page"]):not([data-container="page"] *),
html.ds-inspector-dim-layout [data-container="content"]:not([data-container="page"]):not([data-container="page"] *) {
  visibility: hidden;
  }
      html.ds-inspector-dim-layout [data-container="page"],
      html.ds-inspector-dim-layout [data-container="page"] * {
        visibility: visible;
      }
      html.ds-inspector-dim-page [data-container="page"],
      html.ds-inspector-dim-page [data-container="page"] * {
        visibility: hidden;
      }

      /* The design-mode FAB is the CONTROL surface: it must stay reachable even
         when its host (the layout display container) is dimmed for plane focus
         (visibility is inherited, but the FAB overrides it back to visible). */
      html.design-mode ds-fab {
        visibility: visible !important;
      }
    `;
    return css;
  }

  private removeStyles(): void {
    const el = this.document.getElementById(INSPECTOR_STYLE_ID);
    if (el) el.remove();
  }

  // ── Per-element design toggles ─────────────────────────────────────
  // Each structural element (data-container / data-page) gets its OWN design
  // toggle: a single click hides THAT element (ds-inspector-hidden), never its
  // siblings/ancestors. Clicking again restores it. The click is capture-phase
  // + stopPropagation, so toggling a section never toggles its container.

  private static readonly STRUCT_SEL = '[data-container]';

  private elementToggleHandler: any = null;
  private readonly attachedElements = new Set<Element>();

  private attachElementToggles(): void {
    if (this.elementToggleHandler) return;
    const handler = (ev: Event) => {
      const target = (ev.target as Element | null);
      if (!target) return;
      // The design-mode FAB lives INSIDE the display container; its own clicks
      // must never be hijacked as structural toggles (it would hide the display
      // and/or swallow the panel buttons). Exclude the whole ds-fab subtree.
      if (target.closest && target.closest('ds-fab')) return;
      const struct = this.closestStructural(target);
      if (!struct) return;
      ev.preventDefault();
      ev.stopPropagation();
      struct.classList.toggle('ds-inspector-hidden');
    };
    this.elementToggleHandler = handler;
    this.document.addEventListener('click', handler, true);
    this.markStructuralElements();
  }

  private detachElementToggles(): void {
    if (this.elementToggleHandler) {
      this.document.removeEventListener('click', this.elementToggleHandler, true);
      this.elementToggleHandler = null;
    }
    this.attachedElements.forEach((el) => {
      el.classList.remove('ds-inspector-hidden');
    });
    this.attachedElements.clear();
  }

  /** Annotate structural elements so CSS can show the per-element design badge.
   *  ONLY the ACTIVE plane is annotated: LAYOUT marks the app shell (display +
   *  areas + their structure) but never the page canvas or its subtree; PAGE
   *  marks the page canvas itself and everything inside it. Never both. */
  private markStructuralElements(): void {
    const doc = this.document as any;
    const active = this.fabSvc.activePlane();
    const sel = active === 'layout'
      ? '[data-container]:not([data-container="page"]):not([data-container="page"] *)'
      : active === 'page'
        ? '[data-container="page"], [data-container="page"] [data-container]'
        : '[data-container]';
    // unmark everything first (previous plane)
    doc.querySelectorAll('[data-ds-inspect]').forEach((el: any) => {
      if (el !== this.document) el.removeAttribute('data-ds-inspect');
    });
    this.attachedElements.clear();
    doc.querySelectorAll(sel).forEach((el: any) => {
      const level = DsInspectorService.levelOf(el);
      el.setAttribute('data-ds-inspect', level);
      this.attachedElements.add(el);
    });
  }

  /** Map an element to its canonical level from the unified data-container kind
   *  (display 10, page 20, area 30, row|block 31|32, section 40, subsection 41, content 50). */
  private static levelOf(el: any): string {
    const kind = el.getAttribute && el.getAttribute('data-container');
    if (kind === 'display') return 'display';
    if (kind === 'page') return 'page';
    if (kind === 'area') return 'area';
    if (kind === 'row') return 'row';
    if (kind === 'block') return 'block';
    if (kind === 'section') return 'section';
    if (kind === 'subsection') return 'subsection';
    if (kind === 'content') return 'content';
    return 'area';
  }

  private closestStructural(el: Element): Element | null {
    const active = this.fabSvc.activePlane();
    let n: Element | null = el;
    while (n) {
      if (n.matches && n.matches(DsInspectorService.STRUCT_SEL)) {
        // Only toggle elements of the ACTIVE plane: in LAYOUT mode ignore the
        // page canvas and anything inside it; in PAGE mode toggle the page
        // canvas itself and everything inside it. In BOTH mode, any structural
        // element is toggleable.
        if (active === 'both') return n;
        const insidePage = this.isInsidePage(n);
        const isPageItself = n.matches('[data-container="page"]');
        if (active === 'page' ? insidePage || isPageItself : !insidePage && !isPageItself) return n;
      }
      const parent: HTMLElement | null = n.parentElement;
      if (!parent) return null;
      n = parent;
    }
    return null;
  }

  private isInsidePage(el: Element): boolean {
    if (el.matches && el.matches('[data-container="page"]')) return true;
    let n = el.parentElement;
    while (n) {
      if (n.matches && n.matches('[data-container="page"]')) return true;
      n = n.parentElement;
    }
    return false;
  }

  private scan(): void {
    const doc = this.document as any;
    const p = this.fabSvc.inspector();
    doc
      .querySelectorAll(
        '.ds-inspector-error-missing, .ds-inspector-hardcoded-color, .ds-inspector-error-loose',
      )
      .forEach((el: any) => el.classList.remove(
        'ds-inspector-error-missing', 'ds-inspector-hardcoded-color', 'ds-inspector-error-loose'),
      );
    if (!p.showErrors) return;

    /* 1) Missing data-* on structural elements (sections without a name).
       The page canvas [data-container="page"] is NOT a content section — exclude it. */
    doc.querySelectorAll('section:not([data-container="page"]):not([data-container="section"])').forEach((el: any) => {
      el.classList.add('ds-inspector-error-missing');
    });

    /* 2) Loose content not wrapped in a section.
       A "loose" element is non-structural content directly under the display
       root, an area, the page canvas [data-container="page"], under a row/block
       (groupers must only contain sections), or under a section/subsection.
       Children of layout primitives (h2/div inside a ds-container section,
       header/main wrappers inside a ds-container) are part of the primitive
       and NOT flagged. */
    const isStructural = (el: any): boolean => el.matches
      ? el.matches('[data-container]')
      : false;
    const isLooseHost = (el: any): boolean => el.matches
      ? el.matches('[data-container="display"], [data-container="page"], [data-container="area"], [data-container="row"], [data-container="block"]')
      : false;
    const isPrimitiveInternal = (el: any): boolean => {
      const parent = el.parentElement;
      return !!parent && parent.matches && parent.matches('ds-container');
    };
    doc.querySelectorAll('[data-container="display"], [data-container="page"], [data-container="area"], [data-container="row"], [data-container="block"]').forEach((host: any) => {
      Array.from(host.children || []).forEach((el: any) => {
        if (isStructural(el)) return;
        if (isPrimitiveInternal(el)) return;
        const tag = (el.nodeName || '').toLowerCase();
        if (['script', 'style', 'template', 'ds-fab', 'router-outlet', 'ng-component', 'ng-container', 'h1', 'h2', 'h3', 'p'].includes(tag)) return;
        if (el.children && el.children.length === 0 && (el.textContent || '').trim() === '') return;
        el.classList.add('ds-inspector-error-loose');
      });
    });

    /* 3) Hardcoded colors in inline styles (literal hex/rgb/named, not var(--ds-*)) */
    doc.querySelectorAll('[style]').forEach((el: any) => {
      const s = (el.getAttribute('style') || '').toLowerCase();
      if (this.hasHardcodedColor(s)) el.classList.add('ds-inspector-hardcoded-color');
    });
  }

  /** True if this element sits inside a section (canonical kind="section"/"subsection"). */
  private isInSection(el: any): boolean {
    let n: any = el.parentElement || el.parentNode;
    while (n && n !== this.document) {
      const g = n.getAttribute && n.getAttribute('data-container');
      if (g === 'section' || g === 'subsection') return true;
      n = n.parentElement || n.parentNode;
    }
    return false;
  }

  /** True if a style string contains a literal color not resolved via a var(). */
  private hasHardcodedColor(style: string): boolean {
    const re = /(?:^|;)\s*(?:color|background(?:-color)?|border(?:-[a-z]+)?-color|outline(?:-color)?|fill|stroke)\s*:\s*([^;]+)/g;
    let m: RegExpExecArray | null;
    let found = false;
    while ((m = re.exec(style)) !== null) {
      const value = m[1].trim();
      if (!value || value.includes('var(')) continue;
      if (/#[0-9a-f]{3,8}\b/i.test(value)) { found = true; break; }
      if (/rgba?\(/i.test(value) || /hsla?\(/i.test(value)) { found = true; break; }
      if (/^(black|white|red|green|blue|gray|grey|orange|purple|yellow|teal|navy|maroon|olive|lime|cyan|pink|brown|transparent)$/i.test(value)) {
        found = true; break;
      }
    }
    return found;
  }
}
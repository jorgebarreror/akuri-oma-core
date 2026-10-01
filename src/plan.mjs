// plan.mjs — the renderer-agnostic Design Plan.
//
// The plan is the single, stable input every technology adapter consumes. It is
// semantic (blocks, areas, sections, binds, token roles) — never HTML or a
// framework. A web adapter maps it to CSS/DOM; Flutter maps it to widgets.

export const PLAN_SCHEMA = 1;

function normalize(node) {
  const out = [];
  for (const child of node.children ?? []) {
    if (child.kind === 'DOC') {
      out.push(...normalize(child));
      continue;
    }
    if (child.directive) continue;
    out.push({
      kind: child.kind,
      name: child.name || '',
      address: child.address || '',
      attrs: child.attrs ?? {},
      children: normalize(child),
      directives: (child.children ?? [])
        .filter((c) => c.directive)
        .map((c) => ({ kind: c.kind, name: c.name || '', attrs: c.attrs ?? {} })),
      line: child.line,
    });
  }
  return out;
}

export function directiveOf(node, kind) {
  return (node.directives ?? []).find((d) => d.kind === kind) ?? null;
}

/** The declared root block (PAGE or LAYOUT) of a parsed sketch. */
function rootBlock(parsed) {
  return parsed?.root?.children?.find((c) => c.kind === 'PAGE' || c.kind === 'LAYOUT') ?? parsed?.root ?? null;
}

function findDirective(parsed, kind) {
  return (rootBlock(parsed)?.children ?? []).find((c) => c.kind === kind) ?? null;
}

function rootName(parsed, kind) {
  return parsed?.root?.children?.find((c) => c.kind === kind)?.name ?? null;
}

export function buildPlan({ project, layout, page, data, theme, designSystem, tokens } = {}) {
  if (!page?.root) throw new Error('buildPlan requires a parsed page (with .root)');

  const pageTheme = findDirective(page, 'THEME')?.attrs ?? {};
  const layoutTheme = findDirective(layout, 'THEME')?.attrs ?? {};
  const resolvedTheme = {
    ds: pageTheme.ds || layoutTheme.ds || theme?.ds || null,
    mode: pageTheme.mode || layoutTheme.mode || theme?.mode || 'light',
    complement: pageTheme.complement || layoutTheme.complement || theme?.complement || null,
  };

  const layoutTree = layout ? normalize(layout.root) : [];
  const pageTree = normalize(page.root);

  return {
    schemaVersion: PLAN_SCHEMA,
    project: project ?? null,
    theme: resolvedTheme,
    data: data ?? {},
    tokens: tokens ?? null,
    designSystem: designSystem ?? null,
    layout: layoutTree,
    page: pageTree,
    meta: {
      pageSlug: page.docPageName ?? rootName(page, 'PAGE'),
      layoutName: rootName(layout ?? {}, 'LAYOUT'),
    },
  };
}

export function planBlocks(plan) {
  const out = [];
  const walk = (nodes, parent) => {
    for (const node of nodes) {
      out.push({ address: node.address, kind: node.kind, name: node.name, parent });
      walk(node.children, node.address);
    }
  };
  walk(plan.layout, null);
  walk(plan.page, null);
  return out;
}

export function planBindPaths(plan) {
  const out = [];
  const walk = (nodes) => {
    for (const node of nodes) {
      if (node.attrs?.bind) out.push(node.attrs.bind);
      walk(node.children);
    }
  };
  walk(plan.layout);
  walk(plan.page);
  return [...new Set(out)];
}

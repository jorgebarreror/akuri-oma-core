#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-create-showcase — ARCHITECTURE ONLY.

Creates the design showcase SKELETON under src/shared/design/showcase/:
  - layouts/showcase-layout/  (the layout — a page with a router-outlet inside
    the page container; always one layout)
  - showcase-pages/           (per-page modules with their own i18n/ — POPULATE later)
  - showcase.routes.ts        (local router: layout parent + lazy child routes
    per page, each embedded in the layout)
  - index.ts                  (barrel)
and wires the lazy route into app.routes.ts. NO engineering: the real example
pages are the ENGINEERING of how-to-ds-populate (showcase section — Phase B).
This skeleton compiles (empty shell is valid).

Idempotent, non-destructive.

Usage:
    build.py --root <monorepo-root> --instance <kebab-name>

Exit 0 on success / 1 on an invalid condition of entry.
"""
import argparse, os, re, sys

LAYOUT = """import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DsLayoutComponent, DsContainerComponent } from '../../../components/layout';

@Component({
  selector: 'showcase-layout',
  standalone: true,
  imports: [RouterOutlet, DsLayoutComponent, DsContainerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ds-layout>
      <ds-container role="header" [sticky]="true"><header><ng-content select="[slot=header]"/></header></ds-container>
      <ds-container role="body"><main class="showcase__body"><router-outlet/></main></ds-container>
    </ds-layout>
  `,
})
export class ShowcaseLayout {}
"""

LAYOUT_BARREL = "export * from './showcase-layout';\n"

ROUTES = """import { Routes } from '@angular/router';

/**
 * Showcase local router — the layout wraps every page inside its router-outlet.
 * app.routes.ts points /showcase → this; each page is a lazy child route.
 */
export const SHOWCASE_ROUTES: Routes = [
  {
    path: 'showcase',
    loadComponent: () => import('./layouts/showcase-layout/showcase-layout').then((m) => m.ShowcaseLayout),
    children: [
      { path: '', redirectTo: 'components', pathMatch: 'full' },
    ],
  },
];
"""

BARREL = """export * from './showcase.routes';
export * from './layouts/showcase-layout/showcase-layout';
"""

PAGES = ["components-showcase", "tokens-showcase", "typography-showcase"]


def valid_kebab(name):
    return bool(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name or ""))


def ensure(path, content):
    if os.path.exists(path):
        return False
    os.makedirs(os.path.dirname(path, exist_ok=True))
    with open(path, "w") as f:
        f.write(content)
    return True


def wire_route(app_routes):
    if not os.path.isfile(app_routes):
        return False, "app.routes.ts missing at %s" % app_routes
    with open(app_routes) as f:
        text = f.read()
    marker = "SHOWCASE_ROUTES"
    if marker in text:
        return False, None
    added = "import { SHOWCASE_ROUTES } from '@shared/design/showcase';\n"
    spread = "  ...SHOWCASE_ROUTES,\n"
    lines = text.splitlines(keepends=True)
    last_import = max(i for i, l in enumerate(lines) if l.strip().startswith("import "))
    lines.insert(last_import + 1, added)
    new_text = "".join(lines)
    if "export const routes" in new_text:
        new_text = re.sub(r"(export const routes:\s*Routes\s*=\s*\[)", r"\1\n" + spread, new_text, count=1)
    with open(app_routes, "w") as f:
        f.write(new_text)
    return True, None


def main():
    ap = argparse.ArgumentParser(description="Deterministic builder")
    ap.add_argument("--root", required=True)
    ap.add_argument("--instance", required=True, help="the instance under the root (decided by the orchestrator — how-tos never assume an instance)")
    ap.add_argument("--app-root", required=True,
                help="relative path from the instance root to its app-shell where core/modules/shared and app.routes.ts live (e.g. 'src/app'); decided by the orchestrator, never defaulted")
    args = ap.parse_args()


    root = os.path.abspath(args.root)
    target = os.path.join(root, args.instance)
    app_root_path = os.path.join(target, args.app_root)
    src_root_path = os.path.join(target, os.path.dirname(args.app_root))

    if not os.path.isfile(os.path.join(target, "angular.json")):
        print("FAIL: workspace '%s' not bootstrapped (no angular.json)" % target)
        return 1
    if not valid_kebab(args.instance):
        print("FAIL: instance name '%s' is not kebab-case" % args.instance)
        return 1

    ds = os.path.join(app_root_path, "shared", "design")
    if not os.path.isfile(os.path.join(ds, "tokens", "index.css")):
        print("FAIL: design-system not created; tokens/index.css missing")
        return 1
    if not os.path.isfile(os.path.join(ds, "components", "index.ts")):
        print("FAIL: design-system components/index.ts missing")
        return 1

    sh = os.path.join(ds, "showcase")
    made = []
    made += ["showcase/layouts/showcase-layout/showcase-layout.ts"] if ensure(
        os.path.join(sh, "layouts", "showcase-layout", "showcase-layout.ts"), LAYOUT) else []
    made += ["showcase/layouts/showcase-layout/index.ts"] if ensure(
        os.path.join(sh, "layouts", "showcase-layout", "index.ts"), LAYOUT_BARREL) else []
    made += ["showcase/showcase.routes.ts"] if ensure(os.path.join(sh, "showcase.routes.ts"), ROUTES) else []
    made += ["showcase/index.ts"] if ensure(os.path.join(sh, "index.ts"), BARREL) else []
    for pg in PAGES:
        made += ["showcase/showcase-pages/%s placeholder" % pg] if ensure(
            os.path.join(sh, "showcase-pages", pg + ".ts"), "// placeholder — populated by how-to-ds-populate\n") else []

    changed, err = wire_route(os.path.join(app_root_path, "app.routes.ts"))
    if err:
        print("FAIL:", err)
        return 1
    if changed:
        made.append("app.routes.ts: wired lazy SHOWCASE_ROUTES")

    if made:
        for m in made:
            print("made:", m)
    else:
        print("PASS: showcase skeleton already conformant, nothing to do")
    return 0


if __name__ == "__main__":
    sys.exit(main())
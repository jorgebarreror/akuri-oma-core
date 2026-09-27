#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-create-layout — ARCHITECTURE ONLY (OMA layout contract).

Creates the layout SKELETON under shared/layouts/<tier>/ following the OMA layout contract.
A layout IS a page (orchestrator → integrator → sections) with ONE difference: the
integrator contains a page-container whose content is a single <router-outlet/> that fills
all the available space below the header and above the footer.

  <tier>.layout.ts                        # ORCHESTRATOR: providers + renders integrator
  <tier>.routes.ts                        # lazy route: { path: '<tier>', loadComponent: () => <Tier>Layout }
  business/data/<tier>.data.service.ts
  business/models/<tier>.model.ts
  business/state/<tier>.state.service.ts
  integrators/<tier>-universal.integrator.ts + index.ts
  sections/header-desktop.section.ts      # visible >=1024px (hidden below)
  sections/header-mobile.section.ts       # visible <1024px (hidden at/above)
  sections/footer-mobile.section.ts       # visible <1024px (hidden at/above)
  sections/index.ts
  i18n/en.json + es.json
  index.ts                                # barrel

The default skeleton is VALID with desktop header + mobile header + mobile footer +
page-container (router-outlet). NO engineering: no api-sdk import, no design-system import,
no logic — that is the populate phase.

Idempotent, non-destructive.

Usage:
    build.py --root <monorepo-root> --instance <kebab-name> --app-root <app-shell> --tier <kebab-tier>

Exit 0 on success / 1 on an invalid condition of entry.
"""
import argparse, os, re, sys


def valid_kebab(name):
    return bool(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name or ""))


def ensure(path, content):
    if os.path.exists(path):
        return False
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        f.write(content)
    return True


def wire_route(app_routes, tier):
    """Add a lazy import + route for the layout into app.routes.ts (idempotent)."""
    if not os.path.isfile(app_routes):
        return False, "app.routes.ts missing at %s" % app_routes
    with open(app_routes) as f:
        text = f.read()
    marker = "LAYOUT_%s" % tier.upper().replace("-", "_")
    if marker in text:
        return False, None
    routes_name = "".join(p.capitalize() for p in tier.split("-")) + "Routes"
    import_line = "import { %s } from '@shared/layouts/%s';\n" % (routes_name, tier)
    route_line = (
        "  {\n"
        "    path: '%s',\n"
        "    loadComponent: () => import('@shared/layouts/%s').then((m) => m.%sLayout),\n"
        "    loadChildren: () => import('@shared/layouts/%s').then((m) => m.%s),\n"
        "  },\n" % (tier, tier, routes_name.replace("Routes", ""), tier, routes_name))
    lines = text.splitlines(keepends=True)
    last_import = max(i for i, l in enumerate(lines) if l.strip().startswith("import "))
    lines.insert(last_import + 1, import_line)
    new_text = "".join(lines)
    if "export const routes" in new_text:
        new_text = re.sub(r"(export const routes:\s*Routes\s*=\s*\[)", r"\1\n" + route_line, new_text, count=1)
    with open(app_routes, "w") as f:
        f.write(new_text)
    return True, None


def skeleton(tier):
    stem = tier  # A3 convention: kebab file names (standard.layout.ts)
    cls = "".join(p.capitalize() for p in tier.split("-"))
    layout_cls = cls + "Layout"
    integrator_sel = tier + "-universal-integrator"

    layout_file = (
        "import { ChangeDetectionStrategy, Component } from '@angular/core';\n"
        "import { " + cls + "UniversalIntegrator } from './integrators';\n"
        "import { " + cls + "DataService } from './business/data/" + stem + ".data.service';\n"
        "import { " + cls + "StateService } from './business/state/" + stem + ".state.service';\n\n"
        "/**\n"
        " * " + layout_cls + " — OMA ORCHESTRATOR (the layout entry point).\n"
        " * A layout IS a page: provides state + data services, renders the universal\n"
        " * integrator, never renders content directly. The ONLY difference from a page\n"
        " * is that the integrator hosts a page-container with a <router-outlet/>.\n"
        " */\n"
        "@Component({\n"
        "  selector: 'showcase-" + tier + "',\n"
        "  standalone: true,\n"
        "  imports: [" + cls + "UniversalIntegrator],\n"
        "  providers: [" + cls + "DataService, " + cls + "StateService],\n"
        "  changeDetection: ChangeDetectionStrategy.OnPush,\n"
        "  template: '<div " + integrator_sel + "></div>',\n"
        "  host: { style: 'display: block; width: 100%;' },\n"
        "})\n"
        "export class " + layout_cls + " {}\n"
    )

    routes = (
        "import { Routes } from '@angular/router';\n\n"
        "export const " + cls + "Routes: Routes = [\n"
        "  { path: '', loadComponent: () => import('./" + stem + ".layout').then((m) => m." + layout_cls + ") },\n"
        "];\n"
    )

    data_service = (
        "import { Injectable } from '@angular/core';\n\n"
        "/**\n"
        " * " + cls + "DataService — OMA business/data. The ONLY data access layer for the shell.\n"
        " * Sections never touch it. Real shells call the api-sdk here.\n"
        " */\n"
        "@Injectable()\n"
        "export class " + cls + "DataService {}\n"
    )

    model = (
        "/** " + cls + " — data models (OMA business/models). */\n"
    )

    state_service = (
        "import { Injectable, signal } from '@angular/core';\n\n"
        "/**\n"
        " * " + cls + "StateService — OMA business/state. Owns the shell state (breakpoints,\n"
        " * nav registry, drawers). Provided by the orchestrator; read by sections.\n"
        " */\n"
        "@Injectable()\n"
        "export class " + cls + "StateService {\n"
        "  /** Mobile header/footer visible below the desktop breakpoint (1024px). */\n"
        "  readonly isDesktop = signal(true);\n"
        "}\n"
    )

    integrator = (
        "import { ChangeDetectionStrategy, Component } from '@angular/core';\n"
        "import { RouterOutlet } from '@angular/router';\n"
        "import { StandardHeaderDesktop } from '../sections';\n"
        "import { StandardHeaderMobile } from '../sections';\n"
        "import { StandardFooterMobile } from '../sections';\n\n"
        "/**\n"
        " * " + cls + "UniversalIntegrator — OMA integrators/.\n"
        " * Composes the app-shell: desktop header | mobile header | page-container\n"
        " * (router-outlet, fills all space below header / above footer) | mobile footer.\n"
        " * Owns POSITION + structure, never content.\n"
        " */\n"
        "@Component({\n"
        "  selector: '[" + integrator_sel + "]',\n"
        "  standalone: true,\n"
        "  imports: [RouterOutlet],\n"
        "  changeDetection: ChangeDetectionStrategy.OnPush,\n"
        "  host: { style: 'display: flex; flex-direction: column; min-height: 100dvh; width: 100%;' },\n"
        "  template: `\n"
        "    <div class=\"flex flex-col h-screen w-full overflow-hidden\">\n"
        "      <header-desktop class=\"flex-shrink-0\"/>\n"
        "      <header-mobile class=\"flex-shrink-0\"/>\n"
        "      <div class=\"flex flex-1 min-h-0 overflow-hidden\">\n"
        "        <main class=\"flex-1 min-h-0 overflow-y-auto\">\n"
        "          <section class=\"page-container\" data-page-container=\"page-container\"\n"
        "                   style=\"width:100%; min-height:100%; box-sizing:border-box; margin:0; padding:0;\">\n"
        "            <router-outlet/>\n"
        "          </section>\n"
        "        </main>\n"
        "      </div>\n"
        "      <footer-mobile class=\"flex-shrink-0\"/>\n"
        "    </div>\n"
        "  `,\n"
        "})\n"
        "export class " + cls + "UniversalIntegrator {}\n"
    )

    integrator_barrel = (
        "export { " + cls + "UniversalIntegrator } from './" + stem + "-universal.integrator';\n"
    )

    header_desktop = (
        "import { ChangeDetectionStrategy, Component } from '@angular/core';\n\n"
        "/**\n"
        " * HeaderDesktopSection — OMA sections/. Desktop header, visible >= 1024px.\n"
        " * Dumb: reads shell state, never mutates, never routes.\n"
        " */\n"
        "@Component({\n"
        "  selector: 'header-desktop',\n"
        "  standalone: true,\n"
        "  changeDetection: ChangeDetectionStrategy.OnPush,\n"
        "  host: { style: 'display: block; width: 100%;' },\n"
        "  template: `\n"
        "    <div data-section=\"header-desktop\" class=\"max-md:hidden\">\n"
        "      Desktop header\n"
        "    </div>\n"
        "  `,\n"
        "})\n"
        "export class " + cls + "HeaderDesktopSection {}\n"
    )

    header_mobile = (
        "import { ChangeDetectionStrategy, Component } from '@angular/core';\n\n"
        "/**\n"
        " * HeaderMobileSection — OMA sections/. Mobile header, visible < 1024px.\n"
        " * Dumb: reads shell state, never mutates, never routes.\n"
        " */\n"
        "@Component({\n"
        "  selector: 'header-mobile',\n"
        "  standalone: true,\n"
        "  changeDetection: ChangeDetectionStrategy.OnPush,\n"
        "  host: { style: 'display: block; width: 100%;' },\n"
        "  template: `\n"
        "    <div data-section=\"header-mobile\" class=\"md:hidden\">\n"
        "      Mobile header\n"
        "    </div>\n"
        "  `,\n"
        "})\n"
        "export class " + cls + "HeaderMobileSection {}\n"
    )

    footer_mobile = (
        "import { ChangeDetectionStrategy, Component } from '@angular/core';\n\n"
        "/**\n"
        " * FooterMobileSection — OMA sections/. Mobile footer, visible < 1024px.\n"
        " * Dumb: reads shell state, never mutates, never routes.\n"
        " */\n"
        "@Component({\n"
        "  selector: 'footer-mobile',\n"
        "  standalone: true,\n"
        "  changeDetection: ChangeDetectionStrategy.OnPush,\n"
        "  host: { style: 'display: block; width: 100%;' },\n"
        "  template: `\n"
        "    <div data-section=\"footer-mobile\" class=\"md:hidden\">\n"
        "      Mobile footer\n"
        "    </div>\n"
        "  `,\n"
        "})\n"
        "export class " + cls + "FooterMobileSection {}\n"
    )

    sections_barrel = (
        "export { " + cls + "HeaderDesktopSection } from './header-desktop.section';\n"
        "export { " + cls + "HeaderMobileSection } from './header-mobile.section';\n"
        "export { " + cls + "FooterMobileSection } from './footer-mobile.section';\n"
    )

    en = "{\n  \"LAYOUT_" + tier.upper().replace("-", "_") + "\": {\n  }\n}\n"

    barrel = (
        "export * from './" + stem + ".routes';\n"
        "export * from './" + stem + ".layout';\n"
    )

    return {
        stem + ".layout.ts": layout_file,
        stem + ".routes.ts": routes,
        "business/data/" + stem + ".data.service.ts": data_service,
        "business/models/" + stem + ".model.ts": model,
        "business/state/" + stem + ".state.service.ts": state_service,
        "integrators/" + stem + "-universal.integrator.ts": integrator,
        "integrators/index.ts": integrator_barrel,
        "sections/header-desktop.section.ts": header_desktop,
        "sections/header-mobile.section.ts": header_mobile,
        "sections/footer-mobile.section.ts": footer_mobile,
        "sections/index.ts": sections_barrel,
        "i18n/en.json": en,
        "i18n/es.json": en,
        "index.ts": barrel,
    }


def main():
    ap = argparse.ArgumentParser(description="Deterministic builder")
    ap.add_argument("--root", required=True)
    ap.add_argument("--instance", required=True, help="the instance under the root (decided by the orchestrator — how-tos never assume an instance)")
    ap.add_argument("--tier", required=True, help="kebab layout tier (e.g. 'standard')")
    ap.add_argument("--app-root", required=True,
                help="relative path from the instance root to its app-shell where core/modules/shared and app.routes.ts live (e.g. 'src/app'); decided by the orchestrator, never defaulted")
    args = ap.parse_args()

    root = os.path.abspath(args.root)
    target = os.path.join(root, args.instance)
    app_root_path = os.path.join(target, args.app_root)

    if not os.path.isfile(os.path.join(target, "angular.json")):
        print("FAIL: workspace '%s' not bootstrapped (no angular.json)" % target)
        return 1
    if not valid_kebab(args.instance):
        print("FAIL: instance name '%s' is not kebab-case" % args.instance)
        return 1
    if not valid_kebab(args.tier):
        print("FAIL: tier name '%s' is not kebab-case" % args.tier)
        return 1
    if os.path.isdir(os.path.join(app_root_path, "shared", "layouts", args.tier)):
        print("PASS: layout '%s' already exists, nothing to do (skeleton present)" % args.tier)
        return 0

    layout_dir = os.path.join(app_root_path, "shared", "layouts", args.tier)
    made = []
    for rel, content in skeleton(args.tier).items():
        if ensure(os.path.join(layout_dir, rel), content):
            made.append(rel)

    changed, err = wire_route(os.path.join(app_root_path, "app.routes.ts"), args.tier)
    if err:
        print("FAIL:", err)
        return 1
    if changed:
        made.append("app.routes.ts: wired lazy %s layout skeleton" % args.tier)

    for m in made:
        print("made:", m)
    return 0


if __name__ == "__main__":
    sys.exit(main())
#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-create-page — ARCHITECTURE ONLY (OMA page contract).

The page architecture TEMPLATES are the DETERMINISTIC SOLUTIONS of this how-to. They live
under `examples/_conforming/`: PRIMITIVES (one structural region: header/aside/footer/body)
and COMPOSITES (a selectable page architecture, `<page-type>.<device-suffix>`, built FROM
primitives). The builder SELECTS a composite with `--template <page-type>.<device-suffix>`,
reads its `template.json` (regions → primitive snippets + sections), reads its
`integrator.scaffold.ts` ({{region:<name>}} placeholders), and COMPOSES the integrator by
instantiating each region with its primitive snippet.

Composites selectable now:
  only-body.dtm           → single file that IS the page (body-container + one section)
  header-body.dtm         → brand header (d) + mobile header (m) + body=scroll
  header-aside-page.dtm   → nav header + aside + mobile header/footer + desktop footer + body
  header-aside-page.dm    → same, desktop + mobile (tablet inherits desktop)

Idempotent, non-destructive.

Usage:
    build.py --root <monorepo-root> --instance <kebab-name> --app-root <app-shell> \
             --module <kebab-module> --page <kebab-slug> --template <page-type>.<device-suffix>

The page is built at <app-root>/modules/<module>/pages/<module>-<page>/ and routed from
<module>.routes.ts with path '<page>'.

`--module`, `--page` and `--template` are REQUIRED — non-negotiable conditions of entry.
The page is NOT created unless the orchestrator explicitly requests the module, the page
AND its architecture (no defaults, no guesses).

Exit 0 on success / 1 on an invalid condition of entry.
"""
import argparse, json, os, re, sys

DEVICE_SUFFIX_RE = re.compile(r"^[dtm]{1,3}$")


def valid_kebab(name):
    return bool(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name or ""))


def valid_template(name):
    """A template name is `kebab-page-type.suffix` with a device-suffix (subset of d/t/m)."""
    if "." not in name:
        return False
    page_type, suffix = name.rsplit(".", 1)
    return valid_kebab(page_type) and bool(DEVICE_SUFFIX_RE.match(suffix))


def ensure(path, content):
    if os.path.exists(path):
        return False
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        f.write(content)
    return True


def wire_route(module_routes, page_slug, stem, cls, showcase=False):
    """Add a lazy route for the page into the module's routes file (idempotent).

    akuri-front patterns:
      - feature module (inventory.routes.ts): each page is a lazy child at the TOP level of
        the array: `{ path: '<slug>', loadComponent: () => import('./pages/<stem>/<stem>.page') }`.
      - showcase (showcase.routes.ts): routes live INSIDE the `children: [...]` of the single
        `{ path: 'showcase', loadComponent: ShowcaseLayout, children: [...] }` entry.
    Both insert an INLINE loadComponent keyed by the page slug.
    """
    if not os.path.isfile(module_routes):
        return False, "module routes missing at %s" % module_routes
    with open(module_routes) as f:
        text = f.read()
    if "path: '%s'" % page_slug in text:
        return False, None
    route_line = ("      {\n"
                  "        path: '%s',\n"
                  "        loadComponent: () => import('./pages/%s/%s.page').then((m) => m.%sPage),\n"
                  "      },\n") % (page_slug, stem, stem, cls)
    if showcase:
        # insert into the children array: before the `],` that closes `children: [...]`
        m = re.search(r"children:\s*\[", text)
        if not m:
            return False, "showcase routes %s: no `children: [` found" % module_routes
        close = text.index("],", m.end())
        new_text = text[:close] + route_line + text[close:]
    else:
        if not re.search(r"\];\s*$", text):
            return False, "module routes %s: no closing `];` for the routes array" % module_routes
        new_text = re.sub(r"\];\s*$", "  " + route_line.lstrip() + "];\n", text, count=1)
    with open(module_routes, "w") as f:
        f.write(new_text)
    return True, None


def instantiate(snippet, tokens):
    """Replace `{Token}` placeholders with concrete values (regex, not str.format —
    snippets contain CSS braces that must survive untouched)."""
    for key, value in tokens.items():
        snippet = snippet.replace("{%s}" % key, value)
    return snippet


class ComposeError(Exception):
    pass


def compose_integrator(conforming_dir, manifest, tokens):
    """Assemble the integrator template body from the composite's scaffold + region primitives."""
    if manifest.get("collapse"):
        return None  # only-body.dtm: page file embeds the body directly (no integrator)
    scaffold_path = os.path.join(conforming_dir, manifest["name"] + "." + manifest["device"], "integrator.scaffold.ts")
    if not os.path.isfile(scaffold_path):
        raise ComposeError("composite scaffold missing: %s" % scaffold_path)
    scaffold = open(scaffold_path).read()
    for region, rel in manifest.get("regions", {}).items():
        if not rel:
            raise ComposeError("region '%s' has no primitive" % region)
        prim = os.path.join(conforming_dir, rel + ".snippet")
        if not os.path.isfile(prim):
            raise ComposeError("primitive missing for region '%s': %s" % (region, rel + ".snippet"))
        snippet = instantiate(open(prim).read(), tokens)
        if "{{region:%s}}" % region not in scaffold:
            raise ComposeError("scaffold missing placeholder {{region:%s}}" % region)
        scaffold = scaffold.replace("{{region:%s}}" % region, snippet)
    # any leftover region placeholder → the manifest does not cover the scaffold
    orphan = re.findall(r"\{\{region:([a-z_]+)\}\}", scaffold)
    if orphan:
        raise ComposeError("scaffold regions not provided by manifest: %s" % orphan)
    return scaffold


def scaffold_files(page, stem, cls, page_cls, integrator_sel):
    """Shared scaffold files (routes, business/, i18n, index)."""
    return {
        stem + ".routes.ts": (
            "import { Routes } from '@angular/router';\n\n"
            "export const " + cls + "Routes: Routes = [\n"
            "  { path: '', loadComponent: () => import('./" + stem + ".page').then((m) => m." + page_cls + ") },\n"
            "];\n"
        ),
        "business/data/" + stem + ".data.service.ts": (
            "import { Injectable } from '@angular/core';\n\n"
            "/**\n"
            " * " + cls + "DataService — OMA business/data. The ONLY data access layer for this page.\n"
            " * Sections never touch it. Real modules call the api-sdk here.\n"
            " */\n"
            "@Injectable()\n"
            "export class " + cls + "DataService {}\n"
        ),
        "business/models/" + stem + ".model.ts": "/** " + cls + " — data models (OMA business/models). */\n",
        "business/state/" + stem + ".state.service.ts": (
            "import { Injectable } from '@angular/core';\n\n"
            "/**\n"
            " * " + cls + "StateService — OMA business/state. Owns the page state (signals).\n"
            " * Provided by the orchestrator; read by sections.\n"
            " */\n"
            "@Injectable()\n"
            "export class " + cls + "StateService {}\n"
        ),
        "i18n/en.json": "{\n  \"SHOWCASE_" + page.upper().replace("-", "_") + "\": {\n  }\n}\n",
        "i18n/es.json": "{\n  \"SHOWCASE_" + page.upper().replace("-", "_") + "\": {\n  }\n}\n",
        "index.ts": (
            "export * from './" + stem + ".routes';\n"
            "export * from './" + stem + ".page';\n"
        ),
    }


def write_sections(page_dir, stem, cls, manifest, template):
    made = []
    for name in manifest.get("sections", []):
        section_cls = cls + "".join(p.capitalize() for p in name.split("-")) + "Section"
        dest = os.path.join(page_dir, "sections", name + ".section.ts")
        content = (
            "import { ChangeDetectionStrategy, Component } from '@angular/core';\n\n"
            "/**\n"
            " * " + section_cls + " — dumb section (template: " + template + "). Renders only.\n"
            " * Reads state or inputs, never mutates, never routes, never does http.\n"
            " */\n"
            "@Component({\n"
            "  selector: '" + stem + "-" + name + "',\n"
            "  standalone: true,\n"
            "  changeDetection: ChangeDetectionStrategy.OnPush,\n"
            "  template: `<div data-section=\"" + name + "\"></div>`,\n"
            "})\n"
            "export class " + section_cls + " {}\n"
        )
        if ensure(dest, content):
            made.append("sections/" + name + ".section.ts")
    # sections barrel
    barrel = "".join(
        "export { " + cls + "".join(p.capitalize() for p in n.split("-")) + "Section } from './" + n + ".section';\n"
        for n in manifest.get("sections", []))
    dest = os.path.join(page_dir, "sections", "index.ts")
    if ensure(dest, barrel):
        made.append("sections/index.ts")
    return made


def main():
    ap = argparse.ArgumentParser(description="Deterministic builder")
    ap.add_argument("--root", required=True)
    ap.add_argument("--instance", required=True, help="the instance under the root (decided by the orchestrator — how-tos never assume an instance)")
    ap.add_argument("--module", required=True,
                    help="MANDATORY — the feature module that WILL OWN the page (kebab-case, must exist under <app-root>/modules/<module>). The page is NOT created without its module (non-negotiable condition of entry).")
    ap.add_argument("--page", required=True,
                    help="MANDATORY — the page SLUG (kebab-case). The page is placed at modules/<module>/pages/<module>-<page>/ and routed with path '<page>'.")
    ap.add_argument("--template", required=True,
                    help="MANDATORY — the page architecture template to SELECT (composite): <page-type>.<device-suffix>. The page is NOT created without an explicit template (non-negotiable condition of entry).")
    ap.add_argument("--app-root", required=True,
                help="relative path from the instance root to its app-shell where core/modules/shared live (e.g. 'src/app'); decided by the orchestrator, never defaulted")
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
    if not valid_kebab(args.module):
        print("FAIL: module name '%s' is not kebab-case" % args.module)
        return 1
    if not valid_kebab(args.page):
        print("FAIL: page slug '%s' is not kebab-case" % args.page)
        return 1
    if not valid_template(args.template):
        print("FAIL: template '%s' must be <page-type>.<device-suffix> (suffix subset of d/t/m)" % args.template)
        return 1

    # The SHOWCASE is the natural home for TEST pages (shared/design/showcase). Any other
    # module is a feature module in modules/<module>/. In BOTH cases the page folder is <pages>
    # and the route is wired INLINE (loadComponent) into the module's routes file.
    showcase = args.module == "showcase"
    if showcase:
        module_dir = os.path.join(app_root_path, "shared", "design", "showcase")
        pages_rel = os.path.join(module_dir, "pages")
        module_routes = os.path.join(module_dir, "showcase.routes.ts")
        # showcase pages are named by the page slug itself (no module prefix)
        stem = args.page
    else:
        module_dir = os.path.join(app_root_path, "modules", args.module)
        pages_rel = os.path.join(module_dir, "pages")
        module_routes = os.path.join(module_dir, args.module + ".routes.ts")
        stem = args.module + "-" + args.page
    if not os.path.isdir(module_dir):
        print("FAIL: module '%s' does not exist (%s missing)" % (args.module, module_dir))
        return 1
    if not os.path.isfile(module_routes):
        print("FAIL: module '%s' has no routes file (%s missing)" % (args.module, module_routes))
        return 1
    cls = "".join(p.capitalize() for p in stem.split("-"))
    page_dir = os.path.join(pages_rel, stem)
    if os.path.isfile(os.path.join(page_dir, stem + ".page.ts")):
        print("PASS: page '%s' (module %s) already exists, nothing to do (skeleton present)" % (stem, args.module))
        return 0

    conforming_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "examples", "_conforming")
    comp_dir = os.path.join(conforming_dir, args.template)
    if not os.path.isdir(comp_dir):
        print("FAIL: composite '%s' not found (examples/_conforming/%s)" % (args.template, args.template))
        return 1
    manifest_path = os.path.join(comp_dir, "template.json")
    if not os.path.isfile(manifest_path):
        print("FAIL: composite '%s' missing template.json" % args.template)
        return 1
    manifest = json.load(open(manifest_path))

    page_cls = cls + "Page"
    integrator_sel = stem + "-universal-integrator"
    tokens = {"page": stem, "module": args.module, "stem": stem, "Cls": cls, "PageCls": page_cls, "integratorSel": integrator_sel}

    made = []
    for rel, content in scaffold_files(stem, stem, cls, page_cls, integrator_sel).items():
        if ensure(os.path.join(page_dir, rel), content):
            made.append(rel)

    try:
        body = compose_integrator(conforming_dir, manifest, tokens)
    except ComposeError as e:
        print("FAIL:", e)
        return 1

    if manifest.get("collapse"):
        # only-body.dtm — the page file IS the page (orchestrator + integrator + body).
        dest = os.path.join(page_dir, stem + ".page.ts")
        page_file = (
            "import { ChangeDetectionStrategy, Component } from '@angular/core';\n"
            "import { " + cls + "DataService } from './business/data/" + stem + ".data.service';\n"
            "import { " + cls + "StateService } from './business/state/" + stem + ".state.service';\n\n"
            "/**\n"
            " * " + page_cls + " — OMA page (template: only-body.dtm).\n"
            " * A SINGLE file that is the page: orchestrator + integrator in one component.\n"
            " * Valid minimum: one body-container + one section. No integrators/, no sections/.\n"
            " */\n"
            "@Component({\n"
            "  selector: 'showcase-" + stem + "',\n"
            "  standalone: true,\n"
            "  imports: [],\n"
            "  providers: [" + cls + "DataService, " + cls + "StateService],\n"
            "  changeDetection: ChangeDetectionStrategy.OnPush,\n"
            "  host: { style: 'display: block; width: 100%;' },\n"
            "  template: `\n"
            "    <main class=\"flex-1 min-h-0 overflow-y-auto\" style=\"display:block;width:100%;height:100%;\">\n"
            "      <div data-container=\"body-container\" data-section=\"section-body\">\n"
            "        <!-- sections placed here by the page -->\n"
            "      </div>\n"
            "    </main>\n"
            "  `,\n"
            "})\n"
            "export class " + page_cls + " {}\n"
        )
        if ensure(dest, page_file):
            made.append(stem + ".page.ts")
    else:
        # integrator from the composed scaffold
        integrator = (
            "import { ChangeDetectionStrategy, Component } from '@angular/core';\n\n"
            "/**\n"
            " * " + cls + "UniversalIntegrator — OMA integrators/ (template: " + args.template + ").\n"
            " * Composed FROM primitives: composes the page structure (containers / rows /\n"
            " * sections) and places the dumb sections. Owns POSITION + structure, never content.\n"
            " */\n"
            "@Component({\n"
            "  selector: '[" + integrator_sel + "]',\n"
            "  standalone: true,\n"
            "  imports: [],\n"
            "  changeDetection: ChangeDetectionStrategy.OnPush,\n"
            "  host: { style: 'display: block; width: 100%;' },\n"
            "  template: `\n" + body + "\n  `,\n"
            "})\n"
            "export class " + cls + "UniversalIntegrator {}\n"
        )
        dest = os.path.join(page_dir, "integrators", stem + "-universal.integrator.ts")
        if ensure(dest, integrator):
            made.append("integrators/" + stem + "-universal.integrator.ts")
        dest = os.path.join(page_dir, "integrators", "index.ts")
        if ensure(dest, "export { " + cls + "UniversalIntegrator } from './" + stem + "-universal.integrator';\n"):
            made.append("integrators/index.ts")
        made += write_sections(page_dir, stem, cls, manifest, args.template)
        # page orchestrator
        dest = os.path.join(page_dir, stem + ".page.ts")
        page_file = (
            "import { ChangeDetectionStrategy, Component } from '@angular/core';\n"
            "import { " + cls + "UniversalIntegrator } from './integrators';\n"
            "import { " + cls + "DataService } from './business/data/" + stem + ".data.service';\n"
            "import { " + cls + "StateService } from './business/state/" + stem + ".state.service';\n\n"
            "/**\n"
            " * " + page_cls + " — OMA ORCHESTRATOR (the page entry point, template: " + args.template + ").\n"
            " * Provides state + data services, declares metadata, renders the universal\n"
            " * integrator. It does NOT render content directly and never references a layout.\n"
            " */\n"
            "@Component({\n"
            "  selector: 'showcase-" + stem + "',\n"
            "  standalone: true,\n"
            "  imports: [" + cls + "UniversalIntegrator],\n"
            "  providers: [" + cls + "DataService, " + cls + "StateService],\n"
            "  changeDetection: ChangeDetectionStrategy.OnPush,\n"
            "  template: '<div " + integrator_sel + "></div>',\n"
            "  host: { style: 'display: block; width: 100%;' },\n"
            "})\n"
            "export class " + page_cls + " {}\n"
        )
        if ensure(dest, page_file):
            made.append(stem + ".page.ts")

    changed, err = wire_route(module_routes, args.page, stem, cls)
    if err:
        print("FAIL:", err)
        return 1
    if changed:
        made.append("%s.routes.ts: wired lazy page '%s' (template=%s)" % (args.module, args.page, args.template))

    for m in made:
        print("made:", m)
    return 0


if __name__ == "__main__":
    sys.exit(main())
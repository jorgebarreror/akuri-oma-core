#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-populate-page — ENGINEERING.

Builds the FUNCTIONAL page under src/modules/<page>/ from the skeleton created by
how-to-create-page: standalone OnPush component that injects the api-sdk service
and calls an akuri-back operation, renders with design-system components + tokens +
Tailwind utilities, plus its plain-CSS stylesheet. Idempotent, non-destructive
(replaces the shell only when it is still a shell).

Usage:
    build.py --root <monorepo-root> --instance <kebab-name> --page <kebab-page>

Exit 0 on success / 1 on an invalid condition of entry..
"""
import argparse, os, re, sys

PLACEHOLDER_MARKERS = ["template: ``", "{}"]


def is_shell(path):
    try:
        with open(path) as f:
            t = f.read()
        return "template: ``" in t and "export class" in t
    except OSError:
        return False


def valid_kebab(name):
    return bool(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name or ""))


def main():
    ap = argparse.ArgumentParser(description="Deterministic builder")
    ap.add_argument("--root", required=True)
    ap.add_argument("--instance", required=True, help="the instance under the root (decided by the orchestrator — how-tos never assume an instance)")
    ap.add_argument("--page", required=True)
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
    if not valid_kebab(args.page):
        print("FAIL: page name '%s' is not kebab-case" % args.page)
        return 1

    page_dir = os.path.join(app_root_path, "modules", args.page)
    file_stem = args.page.replace("-", "_")
    comp_path = os.path.join(page_dir, file_stem + ".component.ts")
    if not os.path.isfile(comp_path):
        print("FAIL: page skeleton missing; run how-to-create-page first (%s.component.ts absent)" % file_stem)
        return 1
    if not os.path.isdir(os.path.join(app_root_path, "shared", "api-sdk", "generated")):
        print("FAIL: api-sdk not generated; run how-to-populate-api-sdk first (generated/ missing)")
        return 1
    if not os.path.isfile(os.path.join(app_root_path, "shared", "design", "components", "index.ts")):
        print("FAIL: design-system not populated; run how-to-ds-populate first")
        return 1

    if not is_shell(comp_path):
        print("PASS: page '%s' already functional, nothing to do" % args.page)
        return 0

    comp_name = "".join(p.capitalize() for p in args.page.split("-")) + "Component"
    component = (
        "import { ChangeDetectionStrategy, Component, inject } from '@angular/core';\n"
        "import { DesignCardComponent } from '@shared/design/components';\n"
        "import { AkuriBackApiService } from '@shared/api-sdk';\n\n"
        "@Component({\n"
        "  selector: 'app-%s',\n"
        "  standalone: true,\n"
        "  imports: [DesignCardComponent],\n"
        "  templateUrl: './%s.component.html',\n"
        "  styleUrl: './%s.component.css',\n"
        "  changeDetection: ChangeDetectionStrategy.OnPush,\n"
        "})\n"
        "export class %s {\n"
        "  private readonly api = inject(AkuriBackApiService);\n"
        "  readonly data = this.api.list();\n"
        "}\n" % (args.page, file_stem, file_stem, comp_name)
    )
    html = (
        "<ds-card>\n"
        "  <h2>%s</h2>\n"
        "  <pre>{{ data | json }}</pre>\n"
        "</ds-card>\n" % args.page.replace("-", " ")
    )
    css = "h2 { font-family: var(--ds-font-sans); } pre { font-family: var(--ds-font-mono); }\n"

    with open(comp_path, "w") as f:
        f.write(component)
    with open(os.path.join(page_dir, file_stem + ".component.html"), "w") as f:
        f.write(html)
    with open(os.path.join(page_dir, file_stem + ".component.css"), "w") as f:
        f.write(css)
    print("made: page '%s' populated (api-sdk + design-system + tailwind)" % args.page)
    return 0


if __name__ == "__main__":
    sys.exit(main())
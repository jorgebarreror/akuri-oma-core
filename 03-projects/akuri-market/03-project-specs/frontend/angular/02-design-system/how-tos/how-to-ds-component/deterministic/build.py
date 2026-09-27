#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-ds-component — ENGINEERING.

Builds ONE real standalone OnPush design-system component under
src/shared/design/components/<name>/ and exports it in the components barrel.
Idempotent, non-destructive. Styling uses design tokens + Tailwind (no SCSS.

Usage:
    build.py --root <monorepo-root> --instance <kebab-name> --component <kebab-component>

Exit 0 on success / 1 on an invalid condition of entry.
"""
import argparse, os, re, sys


def valid_kebab(name):
    return bool(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name or ""))


def main():
    ap = argparse.ArgumentParser(description="Deterministic builder")
    ap.add_argument("--root", required=True)
    ap.add_argument("--instance", required=True, help="the instance under the root (decided by the orchestrator — how-tos never assume an instance)")
    ap.add_argument("--component", required=True)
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
    if not valid_kebab(args.component):
        print("FAIL: component name '%s' is not kebab-case" % args.component)
        return 1
    if not args.component.startswith("ds-"):
        print("FAIL: component '%s' must use the universal 'ds-' prefix (ds-tokens-universal: no product prefix)" % args.component)
        return 1
    if args.component.startswith(("oma-", "oma-", "ds-")):
        print("FAIL: component '%s' uses a product prefix — the design system is UNIVERSAL (ds-tokens-universal)" % args.component)
        return 1

    comp_dir = os.path.join(app_root_path, "shared", "design", "components", args.component)
    barrel = os.path.join(app_root_path, "shared", "design", "components", "index.ts")
    if not os.path.isfile(barrel):
        print("FAIL: design-system skeleton missing; components/index.ts absent; run how-to-ds-create first")
        return 1

    file_stem = args.component.replace("-", "_")
    sel = "ds-" + args.component.replace("design-", "")
    cls = "".join(p.capitalize() for p in args.component.split("-")) + "Component"
    comp = (
        "import { ChangeDetectionStrategy, Component } from '@angular/core';\n\n"
        "@Component({\n"
        "  selector: '%s',\n"
        "  standalone: true,\n"
        "  template: `<ng-content/>`,\n"
        "  styles: `:host { display: block; font-family: var(--ds-font-sans); }`,\n"
        "  changeDetection: ChangeDetectionStrategy.OnPush,\n"
        "})\n"
        "export class %s {}\n" % (sel, cls)
    )

    made = []
    path = os.path.join(comp_dir, file_stem + ".component.ts")
    if os.path.exists(path):
        print("PASS: component '%s' already exists, nothing to do" % args.component)
        return 0
    os.makedirs(comp_dir, exist_ok=True)
    with open(path, "w") as f:
        f.write(comp)
    made.append("components/%s/%s.component.ts" % (args.component, file_stem))

    with open(barrel) as f:
        bt = f.read()
    line = "export * from './%s/%s.component';\n" % (args.component, file_stem)
    if line not in bt:
        with open(barrel, "a") as f:
            f.write(line)
        made.append("components/index.ts: export %s" % args.component)

    for m in made:
        print("made:", m)
    return 0


if __name__ == "__main__":
    sys.exit(main())
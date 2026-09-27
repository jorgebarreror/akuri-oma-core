#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-ds-token — add ONE design token to its tier + domain file.

Appends `--ds-<name>: <value>;` to `src/shared/design/tokens/<tier>/<domain>.css`.
Enforces: tier is primitives|composites, domain is declared and exists, name is
kebab-case and does not already exist (no duplicate, no cross-domain), and the
token is NOT a hardcoded duplicate in another domain file. Idempotent,
non-destructive.

Universal + semantic naming: the token name is a ROLE, never a literal color
(ds-tokens-only, ds-tokens-domain-files). Two-tier layout: primitives define WHAT
exists, composites define HOW the UI uses them; primitives never reference
composites.

Usage:
    build.py --root <monorepo-root> --instance <kebab> --tier <primitives|composites> --domain <domain> --name <kebab-token> --value <value> --app-root <app-shell>

Exit 0 on success / 1 on an invalid condition of entry.
"""
import argparse, os, re, sys

# tier -> set of domain files (without extension)
TIERS = {
    "primitives": {"colors", "gradients", "typography", "effects", "shadows", "spacing"},
    "composites": {"surfaces", "status", "forms", "data-viz", "design-mode"},
}
# component slot tokens: domain "components" is special — one file per element
COMPONENT_DOMAIN_DIR = "components"
# literal-color names that a semantic token MUST NOT use
BAD_NAMES = re.compile(r"blue|red|green|gray|grey|yellow|purple|orange|pink|black|white|dark|light|cyan|magenta|teal|indigo|violet")


def valid_kebab(name):
    return bool(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name or ""))


def main():
    ap = argparse.ArgumentParser(description="Deterministic builder")
    ap.add_argument("--root", required=True)
    ap.add_argument("--instance", required=True, help="the instance under the root (decided by the orchestrator — how-tos never assume an instance)")
    ap.add_argument("--tier", required=True, choices=["primitives", "composites"],
                    help="the token tier: primitives (what EXISTS) or composites (how the UI uses primitives)")
    ap.add_argument("--domain", required=True)
    ap.add_argument("--name", required=True)
    ap.add_argument("--value", required=True)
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
    if args.domain not in TIERS[args.tier]:
        print("FAIL: domain '%s' unknown in tier '%s'; valid: %s" % (args.domain, args.tier, ", ".join(sorted(TIERS[args.tier]))))
        return 1
    name = args.name
    if not valid_kebab(name):
        print("FAIL: token name '%s' is not kebab-case" % name)
        return 1
    if not name.startswith("ds-"):
        print("FAIL: token name '%s' must start with 'ds-'" % name)
        return 1
    if BAD_NAMES.search(name):
        print("FAIL: token name '%s' uses a literal color — name by ROLE (primary/secondary/accent/contrast/neutral), not by value" % name)
        return 1

    token = "--%s: %s;" % (name, args.value)
    tokens_dir = os.path.join(app_root_path, "shared", "design", "tokens")
    if args.tier == "composites" and args.domain == "components":
        # component slot tokens: one file per element under composites/components/
        domain_file_dir = os.path.join(tokens_dir, "composites", COMPONENT_DOMAIN_DIR)
        domain_file = os.path.join(domain_file_dir, args.name.replace("ds-component-", "").split("-")[0] + ".css")
    else:
        domain_file = os.path.join(tokens_dir, args.tier, args.domain + ".css")
    if not os.path.isfile(domain_file):
        print("FAIL: domain file '%s' missing (run how-to-ds-create first)" % domain_file)
        return 1

    # duplicate check across ALL token files (both tiers)
    for root_dir, _, files in os.walk(tokens_dir):
        for f in files:
            if not f.endswith(".css"):
                continue
            with open(os.path.join(root_dir, f)) as fh:
                if re.search(r"--%s\s*:" % re.escape(name), fh.read()):
                    print("FAIL: token '%s' already defined in %s (no duplicate, no cross-domain)" % (name, os.path.relpath(os.path.join(root_dir, f), tokens_dir)))
                    return 1

    with open(domain_file, "a") as fh:
        fh.write("\n  %s\n" % token)
    print("made: %s += %s" % (os.path.relpath(domain_file, tokens_dir), token))
    return 0


if __name__ == "__main__":
    sys.exit(main())
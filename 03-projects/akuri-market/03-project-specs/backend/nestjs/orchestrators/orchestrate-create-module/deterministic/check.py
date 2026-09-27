#!/usr/bin/env python3
"""Deterministic checker for orchestrator 'orchestrate-create-module'.

Two roles:
 1) Artefact conformance: the orchestrator doc must carry header, purpose,
    preconditions, ordered invocation, bundled rules, and the fixed global gate
    order (architecture -> engineering -> functionality); no placeholder.
 2) Run-time, INEQUÍVOCA target verification for a concrete module (A3):
      check.py <orchestrator.md> [--instance <name>] [--module-name <kebab>]
              [--supradomain <g>] [--module-dir <abs>] [--target <abs>]
    Verifies: the CLI resolves; --instance resolves to a real bootable A3 path;
    --module-name is kebab and does not already exist. Any failure -> exit 1.
"""
import re, sys, os, shutil, subprocess

SUPRA = ["core-services", "support-services", "business-domains", "business-operation",
         "business-workflow", "platform-services", "role-services", "business-gap",
         "business-intelligence"]

# Leaf skeleton dirs that must exist WITH a .gitkeep (git does not track empty dirs).
SKELETON_LEAF_DIRS = [
    "domain/entities", "domain/errors", "domain/events", "domain/enums", "domain/types",
    "domain/ports", "application/use-cases",
    "infrastructure/http/controllers", "infrastructure/http/dto",
    "__tests__/unit", "__tests__/e2e",
    "docs/en", "docs/es",
]

def kebab_to_class(name):
    return "".join(part.capitalize() for part in name.split("-")) + "Module"


def verify_skeleton(root, supradomain, module_name):
    """Check the RESULT of the build (runtime, post-construction). Returns (ok, list_of_missing).
    Validates every element the deterministic builder must have created."""
    missing = []
    mod_root = os.path.join(root, "src", "modules", supradomain, module_name)
    # Each leaf skeleton dir must exist and carry a .gitkeep.
    for d in SKELETON_LEAF_DIRS:
        full = os.path.join(mod_root, d)
        if not (os.path.isdir(full) and os.path.isfile(os.path.join(full, ".gitkeep"))):
            missing.append("dir/.gitkeep: " + d)
    # module file
    if not os.path.isfile(os.path.join(mod_root, module_name + ".module.ts")):
        missing.append("module: " + module_name + ".module.ts")
    # controller file
    ctrl = os.path.join(mod_root, "infrastructure", "http", "controllers", module_name + ".controller.ts")
    if not os.path.isfile(ctrl):
        missing.append("controller: " + module_name + ".controller.ts")
    # wiring into app.module.ts
    app_module = os.path.join(root, "src", "app.module.ts")
    if os.path.isfile(app_module):
        with open(app_module) as f:
            text = f.read()
        cls = kebab_to_class(module_name)
        if "import { %s } from './modules/%s/%s/%s.module'" % (cls, supradomain, module_name, module_name) not in text:
            missing.append("wire: app.module import missing for " + cls)
        if "imports: [" not in text or cls not in text.split("imports: [", 1)[1]:
            missing.append("wire: %s not listed in AppModule.imports" % cls)
    else:
        missing.append("wire: app.module.ts not found")
    return (len(missing) == 0, missing)

def cli_probe(instance_root=None):
    """Return (ok, msg). Probes global nest, the instance's local nest, then npx.
    instance_root: a verified instance A3 path; its node_modules/.bin/nest is
    the authoritative local location (where the module will be created)."""
    cands = []
    g = shutil.which("nest")
    if g:
        cands.append(("global:nest", [g, "--version"]))
    if instance_root:
        loc = os.path.join(instance_root, "node_modules", ".bin", "nest")
        if os.path.exists(loc):
            cands.append(("instance:%s/node_modules/.bin/nest" % os.path.basename(instance_root), [loc, "--version"]))
    else:
        local = os.path.join(os.getcwd(), "node_modules", ".bin", "nest")
        if os.path.exists(local):
            cands.append(("local:cwd/node_modules/.bin/nest", [local, "--version"]))
    cands.append(("npx:--no-install", ["npx", "--no-install", "@nestjs/cli", "--version"]))
    tried = []
    for label, cmd in cands:
        try:
            r = subprocess.run(cmd, capture_output=True, text=True, timeout=20)
            out = (r.stdout or r.stderr or "").strip()
            tried.append("%s:rc=%s" % (label, r.returncode))
            if r.returncode == 0 and re.search(r"\d+\.\d+", out):
                return True, "CLI-FOUND(%s -> %s)" % (label, out.splitlines()[0][:30])
        except (OSError, subprocess.TimeoutExpired):
            tried.append("%s:ERR" % label)
    return False, "CLI-MISSING(" + ",".join(tried) + ")"

# Known NestJS instances (A3) -> root path under the monorepo.
INSTANCES = {
    "akuri-back": "/media/alfred/PROJECTS1/AKURI/AKURI-MARKET/03-REPOS/akuri-market-monorepo/akuri-back",
    "akuri-market-backend": "/media/alfred/PROJECTS1/AKURI/AKURI-MARKET/03-REPOS/akuri-market-monorepo/akuri-market-backend",
}

def resolve_instance(name):
    """Return a verified bootable A3 path for an instance name, or None."""
    root = INSTANCES.get(name)
    if not root:
        return None
    return root if os.path.isdir(root) and os.path.isfile(os.path.join(root, "src", "main.ts")) else None

def module_path(root, supradomain, name):
    """Absolute expected path for the module under an instance root."""
    return os.path.join(root, "src", "modules", supradomain, name)

def valid_kebab(name):
    """kebab-case: lowercase letters/digits, hyphens between, no leading/trailing hyphen."""
    return bool(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name or ""))

def socratic(instance, module_name, supradomain):
    """Interactive Socratic dialog: ask for missing conditions of entry.
    Only valid options are accepted; an invalid answer ABORTS (returns None).
    Returns the gathered opts dict, or None if any answer was invalid (abort)."""
    import getpass  # noqa: not used; keep stdlib only
    if not instance:
        instance = input("Which Nest instance? (" + ", ".join(INSTANCES) + ") [abort on invalid]: ").strip()
        if not resolve_instance(instance):
            print("ABORT: instance '%s' is not a valid bootable instance." % instance)
            return None
    if not module_name:
        module_name = input("Module name (kebab-case, new): ").strip()
        if not valid_kebab(module_name):
            print("ABORT: module name '%s' is not kebab-case." % module_name)
            return None
    if supradomain not in SUPRA:
        if not supradomain:
            supradomain = input("Supradomain (one of %s): " % ", ".join(SUPRA)).strip()
        if supradomain not in SUPRA:
            print("ABORT: supradomain '%s' is not valid." % supradomain)
            return None
    # re-run full validation by recursion-free check
    root = resolve_instance(instance)
    if not root:
        print("ABORT: instance '%s' not resolvable." % instance)
        return None
    if os.path.exists(module_path(root, supradomain, module_name)):
        print("ABORT: module '%s/%s' already exists (idempotence)." % (supradomain, module_name))
        return None
    return {"instance": instance, "module_name": module_name, "supradomain": supradomain}

def parse_args(argv):
    """Parse --key value pairs into a dict (keys normalized - to _). Returns {} on malformed."""
    out = {}
    i = 0
    while i < len(argv):
        if argv[i].startswith("--") and i + 1 < len(argv) and not argv[i + 1].startswith("--"):
            out[argv[i][2:].replace("-", "_")] = argv[i + 1]
            i += 2
        else:
            i += 1
    return out

REQ = [
    (r">\s*File:\s*\S+", "orchestrator must declare a File: header"),
    (r"purpose", "orchestrator must declare purpose"),
    (r"preconditions|conditions of entry", "orchestrator must declare preconditions"),
    (r"ordered invocation|ordered|invokes?|steps", "orchestrator must have ordered invocation"),
    (r"gate|deterministic|check", "orchestrator must declare a gate per step"),
    (r"bundled rules|governing rules|rules", "orchestrator must bundle governing rules per step"),
    (r"architecture.*engineering.*functionality", "orchestrator must fix the global gate order"),
]

def check_conformance(text):
    """Return list of conformance error strings (empty if conformant)."""
    errs = []
    for pat, msg in REQ:
        if not re.search(pat, text, re.IGNORECASE):
            errs.append(msg)
    if re.search(r"_fill here_|TODO:", text):
        errs.append("leftover placeholder")
    if not re.search("|".join(SUPRA), text):
        errs.append("must reference at least one valid supradomain")
    return errs

def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check.py <orchestrator.md> [--instance <name>] "
              "[--module-name <kebab>] [--supradomain <g>] [--target <abs>]")
        return 1
    path = sys.argv[1]
    try:
        text = open(path).read()
    except OSError as e:
        print("FAIL: cannot read %s: %s" % (path, e))
        return 1
    errs = check_conformance(text)
    if errs:
        for e in errs:
            print("FAIL:", e)
        return 1

    opts = parse_args(sys.argv[2:])

    # --- Pure-doc conformance mode (--check-doc) ---
    if "--check-doc" in sys.argv[2:]:
        print("PASS: orchestrate-create-module doc conformant")
        return 0

    # --- Verify mode (--verify): VALIDATE THE RESULT of the construction. ---
    # Run AFTER the how-to/build.py created the module. This is the gate that
    # guarantees the skeleton came out COMPLETE, so a module can never be left
    # half-built (the bug that produced inventory without __tests__/{dto,gitkeep}).
    if "--verify" in sys.argv[2:]:
        instance = opts.get("instance")
        module_name = opts.get("module_name")
        supradomain = opts.get("supradomain", "core-services")
        root = resolve_instance(instance) if instance else None
        if not root:
            print("FAIL (verify): --instance must resolve to a real bootable A3 path")
            return 1
        if not module_name or not valid_kebab(module_name):
            print("FAIL (verify): --module-name must be kebab-case")
            return 1
        ok, missing = verify_skeleton(root, supradomain, module_name)
        if not ok:
            print("FAIL (verify): module '%s/%s' skeleton INCOMPLETE:" % (supradomain, module_name))
            for m in missing:
                print("  missing:", m)
            print("  -> run `deterministic/build.py --instance %s --module-name %s --supradomain %s`"
                  % (instance, module_name, supradomain))
            return 1
        print("VERIFY-OK(%s/%s: complete skeleton + wiring)" % (supradomain, module_name))
        return 0

    instance = opts.get("instance")
    module_name = opts.get("module_name")
    supradomain = opts.get("supradomain", "core-services")

    # Socratic: if any required condition of entry is missing, ASK for it.
    # Only valid options accepted; an invalid answer ABORTS (exit 1), never invents.
    if not (instance and module_name):
        gathered = socratic(instance, module_name, supradomain)
        if not gathered:
            print("FAIL: aborting — required conditions of entry not satisfied.")
            return 1
        instance, module_name, supradomain = gathered["instance"], gathered["module_name"], gathered["supradomain"]
    # even when all passed as flags, validate them inequívocamente below
    # (an invalid flag value must also abort, per the socratic rule)

    # --- inequívoca: instance must resolve to a real, bootable A3 path ---
    root = resolve_instance(instance) if instance else None
    if not instance:
        print("FAIL: --instance is required (one of: %s)" % ", ".join(INSTANCES))
        return 1
    if not root:
        print("FAIL: unknown or non-bootable instance '%s' (no src/main.ts)" % instance)
        return 1
    print("INSTANCE-OK(%s -> %s)" % (instance, root))

    # --- inequívoca: module name must be kebab and not already exist ---
    if not module_name:
        print("FAIL: --module-name is required (kebab-case)")
        return 1
    if not valid_kebab(module_name):
        print("FAIL: module name '%s' is not kebab-case" % module_name)
        return 1
    if supradomain not in SUPRA:
        print("FAIL: supradomain '%s' not in %s" % (supradomain, ", ".join(SUPRA)))
        return 1
    mdir = module_path(root, supradomain, module_name)
    if os.path.exists(mdir):
        print("FAIL: module already exists (idempotence): %s" % mdir)
        return 1
    print("MODULE-OK(%s/%s -> %s)" % (supradomain, module_name, mdir))

    # --- CLI probe (against the verified instance's own node_modules) ---
    ok, msg = cli_probe(root)
    print(msg)
    return 0 if ok else 1

if __name__ == "__main__":
    sys.exit(main())
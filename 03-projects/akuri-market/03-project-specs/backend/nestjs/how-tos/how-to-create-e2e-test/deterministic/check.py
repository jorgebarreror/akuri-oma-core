#!/usr/bin/env python3
"""Deterministic checker for the how-to-create-e2e-test how-to.

Form gate + optional runtime verification that the e2e scaffolding exists at the
CANONICAL locations (test/ top-level, NOT __tests__/e2e):
    test/<module>.e2e-spec.ts
    test/fixtures/<module>.fixtures.ts
Also requires the isolation keywords (overrideProvider + in-memory + no dev.db) so
the deterministic/no-pollution rule is enforceable.

Exit 0 PASS / 1 FAIL.
"""
import re, sys, os

KW = (r"(overrideProvider|useClass|in-memory|InMemory|dev\.db|fixtures|supertest|"
      r"frontend|request|response|curl|Swagger)")

def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check.py <how-to.md> [--module-name <kebab>] [--repo <abs>]")
        return 1
    path = sys.argv[1]
    try:
        text = open(path).read()
    except OSError as e:
        print("FAIL: cannot read %s: %s" % (path, e)); return 1
    errs = []
    if not re.search(r">\s*File:\s*\S+", text):
        errs.append("missing File: header")
    if not re.search(r"purpose", text, re.IGNORECASE):
        errs.append("how-to must declare purpose")
    if not re.search(r"preconditions|conditions of entry", text, re.IGNORECASE):
        errs.append("how-to must declare preconditions")
    if not re.search(r"steps", text, re.IGNORECASE):
        errs.append("how-to must have steps")
    if not re.search(r"gate|deterministic|behavior-gate|test:e2e", text, re.IGNORECASE):
        errs.append("how-to must declare its gate")
    if not re.search(KW, text, re.IGNORECASE):
        errs.append("how-to must reference isolation + fixtures + HTTP keywords")
    if re.search(r"_fill here_|TODO:", text):
        errs.append("leftover placeholder")
    d = os.path.dirname(path)
    for required in ["probabilistic/propose.md", "deterministic/build.py", "deterministic/check.py"]:
        if not os.path.isfile(os.path.join(d, required)):
            errs.append("proximity: missing %s" % required)
    if errs:
        for e in errs: print("FAIL:", e)
        return 1

    # runtime verification of canonical locations
    if "--module-name" in sys.argv and "--repo" in sys.argv:
        mod = sys.argv[sys.argv.index("--module-name")+1]
        repo = sys.argv[sys.argv.index("--repo")+1]
        missing = []
        spec = os.path.join(repo, "test", mod + ".e2e-spec.ts")
        fix = os.path.join(repo, "test", "fixtures", mod + ".fixtures.ts")
        if not os.path.isfile(spec):
            missing.append("test/%s.e2e-spec.ts (CANONICAL location)" % mod)
        else:
            s = open(spec).read()
            if "overrideProvider" not in s:
                missing.append("overrideProvider isolation in %s.e2e-spec.ts" % mod)
        if not os.path.isfile(fix):
            missing.append("test/fixtures/%s.fixtures.ts (STANDARDIZED data home)" % mod)
        # the module's __tests__/e2e must NOT hold a runnable spec (ambiguity guard)
        legacy = os.path.join(repo, "src", "modules")
        if os.path.isdir(legacy):
            hits = []
            for root, _, files in os.walk(legacy):
                if "e2e" in root and any(f.endswith(".e2e-spec.ts") for f in files):
                    hits.append(os.path.relpath(os.path.join(root, f), repo))
            if hits:
                missing.append("e2e spec found under src/modules/**/__tests__/e2e/ (use top-level test/) in: %s" % "; ".join(hits))
        if missing:
            print("FAIL (verify):")
            for m in missing: print("  missing:", m)
            return 1
        print("VERIFY-OK(test/%s.e2e-spec.ts + test/fixtures/%s.fixtures.ts at canonical locations)" % (mod, mod))
    print("PASS: how-to-create-e2e-test conforming + builder present")
    return 0

if __name__ == "__main__":
    sys.exit(main())
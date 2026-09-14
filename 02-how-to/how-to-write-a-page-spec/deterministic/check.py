#!/usr/bin/env python3
"""Deterministic checker for a filled page-spec form (a page.mdl).

Usage: check.py <artifact.mdl>  -> prints PASS/FAIL, exit 0/1.

A filled page-spec form is conforming when it carries the `> File:` header,
the four-phase contract (architecture -> engineering -> design -> tests) in
fixed order, the template reference, and no placeholder remains. This is the
L1 rule 9 guarantee: probabilistic proposes, this script guarantees.
"""
import re, sys

REQUIRED_BLOCKS = ["page:", "architecture:", "engineering:", "design:", "i18n:", "tests:"]
FIXED_ORDER = ["architecture:", "engineering:", "design:", "i18n:", "tests:"]

PLACEHOLDERS = ["_fill here_", "<page>", "<template>", "<module>", "TODO:"]


def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check.py <artifact.mdl>"); return 1
    path = sys.argv[1]
    try:
        with open(path) as f:
            text = f.read()
    except OSError as e:
        print("FAIL: cannot read %s: %s" % (path, e)); return 1

    errs = []
    # self-declaration: either the markdown `> File:` header OR the akuri-dal
    # YAML header convention (`# <basename>.mdl — <description>` on line 1)
    has_md_header = bool(re.search(r">\s*File:\s*\S+", text))
    first_line = text.splitlines()[0].strip() if text.splitlines() else ""
    has_mdl_header = bool(re.match(r"^#\s+\S+\.mdl\b", first_line))
    if not has_md_header and not has_mdl_header:
        errs.append("missing File: header self-declaration (markdown `> File:` or akuri-dal `# <name>.mdl`)")

    for blk in REQUIRED_BLOCKS:
        if not re.search(r"^\s*%s" % re.escape(blk), text, re.MULTILINE):
            errs.append("missing block: %s" % blk)

    # phase order must be architecture -> engineering -> design -> i18n -> tests
    positions = [text.find(blk) for blk in FIXED_ORDER]
    if any(p == -1 for p in positions):
        pass  # already reported as missing blocks
    elif positions != sorted(positions):
        errs.append("phase order violated: must be architecture -> engineering -> design -> i18n -> tests")

    if not re.search(r"^\s*template:\s*\S+", text, re.MULTILINE):
        errs.append("missing template reference (page.template)")

    if not re.search(r"^\s*pageContainer:\s*$", text, re.MULTILINE) or \
       not re.search(r'root:.*ds-container role=.{0,3}page', text):
        errs.append('pageContainer.root MUST be ds-container role="page" (fixed root shell)')

    for pat in PLACEHOLDERS:
        if pat in text:
            errs.append("leftover placeholder: %s" % pat)

    if errs:
        for e in errs:
            print("FAIL:", e)
        return 1
    print("PASS: artifact is a conforming page-spec form (page.mdl)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
#!/usr/bin/env python3
"""check-component-usage — DS components are imported from the DS, never re-implemented.

A JSX tag starting with `Ds` MUST resolve to an import from the design/ux layer
(`shared/design`, `shared/ux`). Entry: --page-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "lib"))
from gate import emit, read_all  # noqa: E402

TAG = re.compile(r"<([A-Z]\w+)")
IMPORT = re.compile(r"""import[^;]*?\{([^}]*)\}[^;]*?from\s*['"]([^'"]+)['"]""")
DS_PATH = re.compile(r"shared/(design|ux)")


def main() -> int:
    ap = argparse.ArgumentParser(description="DS components are imported from the DS.")
    ap.add_argument("--page-root", required=True)
    args = ap.parse_args()
    root = Path(args.page_root)
    failures = []
    for p, text in read_all(root, suffixes=(".tsx",)).items():
        imported_from_ds = set()
        for names, spec in IMPORT.findall(text):
            if DS_PATH.search(spec):
                imported_from_ds.update(n.strip().split(" as ")[0] for n in names.split(","))
        for tag in set(TAG.findall(text)):
            if tag.startswith("Ds") and tag not in imported_from_ds:
                failures.append(f"{p.name}: <{tag}> is not imported from the DS (shared/design|ux)")
    return emit("component-usage", failures)


if __name__ == "__main__":
    sys.exit(main())

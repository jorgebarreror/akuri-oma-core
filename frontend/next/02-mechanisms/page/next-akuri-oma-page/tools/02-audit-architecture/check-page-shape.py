#!/usr/bin/env python3
"""check-page-shape — the page composes the OMA container chain, not raw layout tags.

The design system container (`DsContainer`) with `kind` carries the spine
(page → container → section). Raw `<main>/<section>/<aside>/<article>` are forbidden.

Entry: --page-root <dir>. Exit: 0 PASS; 1 FAIL; 2 usage.
"""
import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "lib"))
from gate import contract, emit, read_all  # noqa: E402

HERE = Path(__file__).resolve().parent


def main() -> int:
    ap = argparse.ArgumentParser(description="Audit the OMA container chain of a Next.js page.")
    ap.add_argument("--page-root", required=True)
    args = ap.parse_args()
    c = contract(HERE)
    texts = read_all(Path(args.page_root))
    joined = "\n".join(texts.values())
    failures = []

    component = c["components"]["container"]["component"]
    for tag in c["components"]["forbiddenManualLayout"]:
        if tag in joined:
            failures.append(f"manual layout tag '{tag}' — use {component}")
    if component not in joined:
        failures.append(f"no {component} in the page (the spine is not built)")
    return emit("page-shape", failures)


if __name__ == "__main__":
    sys.exit(main())

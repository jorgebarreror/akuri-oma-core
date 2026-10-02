#!/usr/bin/env python3
"""GATE for rule: single-notification-channel (Angular / Akuri-OMA).

The app has ONE notification channel: `src/app/core/notification/notification.service.ts` painted
by a single host component (`*notification-host*.component.ts`). No SECOND notification service
may exist — every level (interceptors, error handler, pages) funnels into the same channel.

- --action=audit : FAIL when the channel is missing or a second one exists.
- --action=create/fix : report the offenders (a human wires the single channel).

Usage: python3 check-single-notification-channel.py --path <instance root | src/app>
"""

import argparse
import sys
from pathlib import Path

SKIP_DIRS = ("node_modules", "dist", "build", ".git")
# Vendored layers (the design system's own DsNotificationService is NOT the app channel).
VENDOR = ("shared/design/", "shared/ux/", "shared/core/")
CHANNEL = ("core", "notification", "notification.service.ts")
HOST_GLOB = "*notification-host*.component.ts"


def app_root(path: Path) -> Path:
    if (path / "core").is_dir() and (path / "shared").is_dir():
        return path
    if (path / "src" / "app").is_dir():
        return path / "src" / "app"
    return path


def offenses(app: Path) -> list[str]:
    out: list[str] = []
    channel = app.joinpath(*CHANNEL)
    if not channel.is_file():
        out.append(f"missing the notification channel: {channel}")

    if not any(p.is_file() for p in app.rglob(HOST_GLOB)):
        out.append("missing the notification HOST component (*notification-host*.component.ts)")

    if channel.is_file():
        for p in app.rglob("*notification*.service.ts"):
            if not p.is_file() or any(s in p.parts for s in SKIP_DIRS):
                continue
            rel = p.relative_to(app).as_posix()
            if rel.startswith(VENDOR) or p.resolve() == channel.resolve():
                continue
            out.append(f"a SECOND notification service exists: {p}")
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="The app has exactly one notification channel.")
    ap.add_argument("--action", default="audit", choices=["create", "audit", "fix"])
    ap.add_argument("--path", default=".")
    args = ap.parse_args()
    root = Path(args.path)
    if not root.exists():
        print(f"FAIL: path not found: {args.path}")
        return 1
    app = app_root(root)
    problems = offenses(app)
    if problems:
        for p in problems:
            print(f"FAIL: {p}")
        return 1
    print("PASS: a single notification channel (service + host)")
    return 0


if __name__ == "__main__":
    sys.exit(main())

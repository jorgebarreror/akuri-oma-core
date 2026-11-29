#!/usr/bin/env python3
import argparse
import os
import re
import sys

from work_lib import load_story

STORY_RE = re.compile(r"^####\s+((?:US|W)(?:-[A-Z0-9]+)?-\d+)\s+[·-]\s+(.+)$", re.M)
PRIORITY_RE = re.compile(r"\*\*Prioridad:\*\*\s*P[0-2]\b")
STATE_RE = re.compile(r"\*\*Estado:\*\*\s*(Hecho|Parcial|Pendiente)\b")
ACTOR_RE = re.compile(r"\*\*Como\*\*.+\*\*quiero\*\*.+\*\*para\*\*", re.I)
CRITERIA_RE = re.compile(r"^-\s*Criterios:\s*\S", re.M | re.I)
GAP_RE = re.compile(r"^-\s*Brecha:\s*\S", re.M | re.I)
EVIDENCE_RE = re.compile(r"^-\s*Evidencia:\s*\S", re.M | re.I)
CHAPTERS = (
    "## CHAPTER 1: PURPOSE & USE MODES",
    "## CHAPTER 2: ROLES",
    "## CHAPTER 3: HISTORIAS",
    "## CHAPTER 4:",
    "## CHAPTER 5:",
)
SECTIONS = ("SECTION 01-PURPOSE", "SECTION 02-USE-MODES")


def backlog_files(root):
    epics = os.path.join(root, "epics")
    found = []
    delivery = os.path.join(root, "backlog-entrega.md")
    if os.path.isfile(delivery):
        found.append(delivery)
    if not os.path.isdir(epics):
        return found
    for domain in sorted(os.listdir(epics)):
        folder = os.path.join(epics, domain)
        if not os.path.isdir(folder):
            continue
        for name in sorted(os.listdir(folder)):
            if name.startswith("backlog-") and name.endswith(".md"):
                found.append(os.path.join(folder, name))
    return found


def check_file(path, root):
    fails = []
    name = os.path.basename(path)
    domain = os.path.basename(os.path.dirname(path))
    is_delivery = os.path.abspath(os.path.dirname(path)) == os.path.abspath(root)
    meta, body = load_story(path)

    if str(meta.get("doc-type", "")).strip() != "BACKLOG":
        fails.append("B02: {} doc-type is {!r}, expected BACKLOG".format(name, meta.get("doc-type")))
    if str(meta.get("file", "")).strip() != name:
        fails.append("B02: {} frontmatter file is {!r}".format(name, meta.get("file")))
    if not is_delivery and str(meta.get("epic", "")).strip() != domain:
        fails.append("B02: {} epic {!r} != folder {!r}".format(name, meta.get("epic"), domain))
    for key in ("title", "summary"):
        if not str(meta.get(key, "")).strip():
            fails.append("B02: {} has no {}".format(name, key))
    if str(meta.get("level", "")).strip() not in ("L3", "L2", "L1"):
        fails.append("B02: {} level {!r} is not an L-level".format(name, meta.get("level")))

    for chapter in CHAPTERS:
        if chapter not in body:
            fails.append("B03: {} missing '{}'".format(name, chapter))
    for section in SECTIONS:
        if section not in body:
            fails.append("B03: {} missing '{}'".format(name, section))

    stories = STORY_RE.findall(body)
    if not stories:
        fails.append("B04: {} declares no story".format(name))

    blocks = re.split(r"^####\s+", body, flags=re.M)[1:]
    for block in blocks:
        header = block.splitlines()[0] if block.splitlines() else ""
        story_id = header.split()[0] if header else "?"
        if not PRIORITY_RE.search(block):
            fails.append("B05: {} has no Prioridad P0-P2".format(story_id))
        state = STATE_RE.search(block)
        if not state:
            fails.append("B05: {} has no Estado Hecho|Parcial|Pendiente".format(story_id))
        if not ACTOR_RE.search(block):
            fails.append("B05: {} has no Como/quiero/para".format(story_id))
        if not CRITERIA_RE.search(block):
            fails.append("B05: {} has no Criterios".format(story_id))
        if not EVIDENCE_RE.search(block):
            fails.append("B05: {} has no Evidencia".format(story_id))
        if state and state.group(1) != "Hecho" and not GAP_RE.search(block):
            fails.append("B05: {} is {} without Brecha".format(story_id, state.group(1)))
    return fails


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--repo", required=True)
    parser.add_argument("--root")
    args = parser.parse_args()

    root = args.root or os.path.join(args.repo, ".akuri", "docs")
    if not os.path.isdir(root):
        print("PASS backlog (no corpus at {})".format(root))
        return 0

    files = backlog_files(root)
    if not files:
        print("FAIL backlog")
        print("  B01: no docs/epics/<domain>/backlog-<domain>.md and no docs/backlog-entrega.md under {}".format(root))
        return 1

    fails = []
    seen = {}
    for path in files:
        fails.extend(check_file(path, root))
        _meta, body = load_story(path)
        for story_id, _title in STORY_RE.findall(body):
            if story_id in seen:
                fails.append("B06: {} declared in {} and {}".format(story_id, seen[story_id], path))
            else:
                seen[story_id] = path

    if fails:
        print("FAIL backlog")
        for fail in fails:
            print("  {}".format(fail))
        return 1

    print("PASS backlog — {} file(s), {} story(ies)".format(len(files), len(seen)))
    return 0


if __name__ == "__main__":
    sys.exit(main())

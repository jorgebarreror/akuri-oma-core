import os
import re

from work_lib import load_story

HISTORY_DIR = os.path.join(".akuri", "history")
OUTCOMES = ("open", "done", "parked", "abandoned")
SECTIONS = ("outcome", "built", "gates", "attempts")
PLACEHOLDER_RE = re.compile(r"^(<.*>|pending|todo|tbd|)$", re.I)
AC_RE = re.compile(r"AC-\d+")
EXIT_OK_RE = re.compile(r"exit\D{0,3}0\b", re.I)
EPIC_PATH_RE = re.compile(r"(?:^|/)docs/epics/([^/]+)/")


def declared_epic(story):
    epic = str(story.get("epic", "")).strip()
    if epic:
        return epic
    path = str(story.get("transversal", "")).replace("\\", "/")
    match = EPIC_PATH_RE.search(path)
    return match.group(1) if match else ""


def manual_acs(story):
    found = []
    for entry in story.get("manual_verification") or []:
        if isinstance(entry, dict):
            ac = str(entry.get("ac", "")).strip()
            if ac:
                found.append(ac)
        elif isinstance(entry, str):
            found.extend(AC_RE.findall(entry))
    if not found:
        layer = (story.get("layers") or {}).get("manual") or {}
        for ac in layer.get("justified_by") or []:
            if isinstance(ac, str) and AC_RE.fullmatch(ac.strip()):
                found.append(ac.strip())
    return sorted(dict.fromkeys(found))


def epic_folders(repo):
    root = os.path.join(repo, HISTORY_DIR)
    if not os.path.isdir(root):
        return []
    return sorted(
        os.path.join(root, name)
        for name in os.listdir(root)
        if os.path.isdir(os.path.join(root, name)) and not name.startswith(".")
    )


def entries(repo, epic=None):
    """Entry folders live one level below an epic: history/<epic>/<id>-<slug>/."""
    folders = [os.path.join(repo, HISTORY_DIR, epic)] if epic else epic_folders(repo)
    found = []
    for folder in folders:
        if not os.path.isdir(folder):
            continue
        found.extend(
            os.path.join(folder, name)
            for name in os.listdir(folder)
            if os.path.isdir(os.path.join(folder, name)) and not name.startswith(".")
        )
    return sorted(found)


def sections(body):
    out, current, buffer = {}, None, []
    for line in body.splitlines():
        if line.startswith("## "):
            if current is not None:
                out[current] = "\n".join(buffer).strip()
            current = line[3:].strip().lower()
            buffer = []
        elif current is not None:
            buffer.append(line)
    if current is not None:
        out[current] = "\n".join(buffer).strip()
    return out


def _as_list(value):
    if isinstance(value, list):
        return [str(item).strip() for item in value]
    if isinstance(value, str) and value.strip():
        return [value.strip()]
    return []


def validate(dirpath, epic=None):
    """Return (fails, on-course frontmatter) for one history entry."""
    fails = []
    name = os.path.basename(dirpath)
    parent = os.path.basename(os.path.dirname(dirpath))
    on_course = os.path.join(dirpath, "on-course.md")
    if not os.path.isfile(on_course):
        return ["H01: {} has no on-course.md".format(name)], {}

    story, _ = load_story(on_course)
    item = str(story.get("id", "")).strip()
    expected_epic = declared_epic(story) or epic
    if expected_epic and parent != expected_epic:
        fails.append(
            "H02: {} lives under {!r}, the ficha epic is {!r}".format(
                name, parent, expected_epic
            )
        )
    if not item:
        fails.append("H01: {} on-course.md has no id".format(name))
    elif not (name == item or name.startswith(item + "-")):
        fails.append("H02: folder {} does not match item {}".format(name, item))

    report = os.path.join(dirpath, "report.md")
    if not os.path.isfile(report):
        fails.append("H03: {} has no report.md".format(name))
        return fails, story

    meta, body = load_story(report)
    report_item = str(meta.get("item", "")).strip()
    if report_item != item:
        fails.append("H03: report.item {!r} != {!r}".format(report_item, item))
    outcome = str(meta.get("outcome", "")).strip()
    if outcome not in OUTCOMES:
        fails.append("H03: report.outcome {!r} not in {}".format(outcome, list(OUTCOMES)))
    if not str(meta.get("opened", "")).strip():
        fails.append("H03: report.opened is empty")

    body_sections = sections(body)
    for required in SECTIONS:
        if required not in body_sections:
            fails.append("H03: report missing section '{}'".format(required))

    if outcome == "done":
        if str(story.get("status", "")).strip() != "done":
            fails.append("H04: outcome done but on-course status is {!r}".format(story.get("status")))
        gates = body_sections.get("gates", "")
        if not any(EXIT_OK_RE.search(line) for line in gates.splitlines()):
            fails.append("H04: report.gates has no 'exit 0' line")
        if not re.search(r"^###\s+Attempt", body_sections.get("attempts", ""), re.M):
            fails.append("H04: report.attempts has no attempt entry")

    acs = manual_acs(story)
    if acs:
        protocol = os.path.join(dirpath, "protocol.md")
        if not os.path.isfile(protocol):
            fails.append("H05: {} has no protocol.md for {}".format(name, ", ".join(acs)))
        manual_test = os.path.join(dirpath, "manual-test.md")
        if not os.path.isfile(manual_test):
            fails.append("H05: {} has no manual-test.md".format(name))
        else:
            meta_mt, _body_mt = load_story(manual_test)
            if str(meta_mt.get("item", "")).strip() != item:
                fails.append("H05: manual-test.item {!r} != {!r}".format(meta_mt.get("item"), item))
            declared = set(_as_list(meta_mt.get("ac")))
            missing = [ac for ac in acs if ac not in declared]
            if missing:
                fails.append("H05: manual-test.ac missing {}".format(missing))
            result = str(meta_mt.get("result", "")).strip().upper()
            if outcome == "done" and result != "PASS":
                fails.append("H05: manual-test.result is {!r}, expected PASS".format(meta_mt.get("result")))
            for key in ("who", "when", "environment"):
                value = str(meta_mt.get(key, "")).strip()
                if not value or PLACEHOLDER_RE.match(value):
                    fails.append("H05: manual-test.{} is not signed".format(key))
    return fails, story

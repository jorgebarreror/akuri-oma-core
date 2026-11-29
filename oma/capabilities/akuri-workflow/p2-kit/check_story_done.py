#!/usr/bin/env python3
import argparse
import os
import subprocess
import sys

from check_scope import check_scope, is_git_work_tree
from history_lib import declared_epic, entries, validate
from work_lib import Result, load_story

LAYERS = (
    "persistence",
    "backend",
    "frontend",
    "ux",
    "seed",
    "tests-unit",
    "tests-integral",
    "manual",
)
GATE_TIMEOUT = 600


def _non_empty_str(value):
    return isinstance(value, str) and bool(value.strip())


def _non_empty(value):
    if isinstance(value, str):
        return bool(value.strip())
    if isinstance(value, (list, dict)):
        return bool(value)
    return False


def _mapping(value):
    return value if isinstance(value, dict) else {}


def check_d02(evidence, frontmatter, result):
    acceptance = frontmatter.get("acceptance")
    if not isinstance(acceptance, list):
        result.add("D02", "acceptance must be a list")
        return
    ac_ids = []
    for ac in acceptance:
        if isinstance(ac, dict) and _non_empty_str(ac.get("id")):
            ac_ids.append(ac.get("id").strip())
    if not ac_ids:
        return

    green_acs = set()
    tests = frontmatter.get("tests")
    if isinstance(tests, list):
        for test in tests:
            if not isinstance(test, dict):
                continue
            ac_id = test.get("ac")
            if not _non_empty_str(ac_id):
                continue
            green = test.get("green")
            if not isinstance(green, dict):
                continue
            exit_code = green.get("exit")
            if (
                not isinstance(exit_code, bool)
                and exit_code == 0
                and _non_empty_str(green.get("cmd"))
            ):
                green_acs.add(ac_id.strip())

    manual_acs = set()
    manual = evidence.get("manual")
    if isinstance(manual, list):
        for entry in manual:
            if not isinstance(entry, dict):
                continue
            if entry.get("result") == "ok" and _non_empty_str(entry.get("ac")):
                manual_acs.add(entry.get("ac").strip())

    for ac_id in ac_ids:
        if ac_id in green_acs or ac_id in manual_acs:
            continue
        result.add(
            "D02",
            "AC {} has no green test and no manual evidence".format(ac_id),
        )


def check_d03(evidence, repo, execute, result):
    gates = evidence.get("gates")
    if not isinstance(gates, list) or not gates:
        result.add("D03", "evidence.gates must be a non-empty list")
        return
    for idx, gate in enumerate(gates):
        if not isinstance(gate, dict):
            result.add("D03", "gates[{}] must be a mapping".format(idx))
            continue
        label = gate.get("id") if _non_empty_str(gate.get("id")) else idx
        for key in ("id", "cmd", "exit"):
            if key not in gate:
                result.add("D03", "gate {} is missing {}".format(label, key))
        if not _non_empty_str(gate.get("cmd")):
            result.add("D03", "gate {} cmd must be non-empty".format(label))
            continue
        exit_code = gate.get("exit")
        if isinstance(exit_code, bool) or exit_code != 0:
            result.add("D03", "gate {} declared exit is {!r}".format(label, exit_code))
        if not execute:
            continue
        try:
            proc = subprocess.run(
                gate.get("cmd"),
                shell=True,
                cwd=repo,
                capture_output=True,
                text=True,
                timeout=GATE_TIMEOUT,
            )
        except subprocess.TimeoutExpired:
            result.add("D03", "gate {} timed out after {}s".format(label, GATE_TIMEOUT))
            continue
        except OSError as exc:
            result.add("D03", "gate {} could not run: {}".format(label, exc))
            continue
        if proc.returncode != 0:
            result.add(
                "D03",
                "gate {} re-run exited {}".format(label, proc.returncode),
            )


def check_d05(evidence, result):
    builder = _mapping(evidence.get("builder"))
    reviewer = _mapping(evidence.get("reviewer"))
    builder_provider = builder.get("provider")
    reviewer_provider = reviewer.get("provider")
    if not _non_empty_str(builder_provider):
        result.add("D05", "evidence.builder.provider must be non-empty")
    if not _non_empty_str(reviewer_provider):
        result.add("D05", "evidence.reviewer.provider must be non-empty")
    if not (_non_empty_str(builder_provider) and _non_empty_str(reviewer_provider)):
        return
    if builder_provider.strip() != reviewer_provider.strip():
        return
    exception = evidence.get("provider_exception")
    if not _non_empty_str(exception):
        result.add(
            "D05",
            "builder and reviewer provider are both {!r}".format(builder_provider.strip()),
        )


def check_d06(evidence, result):
    approval = evidence.get("approval")
    if not isinstance(approval, dict):
        result.add("D06", "evidence.approval must be a mapping")
        return
    for key in ("by", "at"):
        if not _non_empty_str(approval.get(key)):
            result.add("D06", "approval.{} must be non-empty".format(key))
    did = approval.get("did")
    if isinstance(did, list):
        did_text = " ".join(str(item) for item in did)
    elif isinstance(did, str):
        did_text = did
    else:
        did_text = ""
    if not did_text.strip():
        result.add("D06", "approval.did must be non-empty")
    for action in ("ran_app", "reviewed_diff"):
        if action not in did_text:
            result.add("D06", "approval.did is missing {}".format(action))


def check_d07(evidence, result):
    decided = evidence.get("decided")
    if decided is None:
        return
    if not isinstance(decided, list):
        result.add("D07", "evidence.decided must be a list")
        return
    for idx, entry in enumerate(decided):
        if isinstance(entry, str):
            if entry.strip().startswith("no-rule:"):
                continue
            result.add("D07", "decided[{}] has no rule and no no-rule: prefix".format(idx))
        elif isinstance(entry, dict):
            if not _non_empty_str(entry.get("rule")):
                result.add("D07", "decided[{}].rule must be non-empty".format(idx))
        else:
            result.add("D07", "decided[{}] must be a mapping or string".format(idx))


def check_d08(frontmatter, result):
    handover = frontmatter.get("handover")
    if handover is None:
        return
    if not isinstance(handover, dict):
        result.add("D08", "handover must be a mapping")
        return
    for key in ("state", "next", "red_green", "files"):
        if not _non_empty(handover.get(key)):
            result.add("D08", "handover.{} must be non-empty".format(key))


def check_d09(frontmatter, result):
    layers = frontmatter.get("layers")
    if not isinstance(layers, dict):
        result.add("D09", "layers must be a mapping with 8 keys")
        return
    ac_ids = set()
    acceptance = frontmatter.get("acceptance")
    if isinstance(acceptance, list):
        for ac in acceptance:
            if isinstance(ac, dict) and _non_empty_str(ac.get("id")):
                ac_ids.add(ac.get("id").strip())
    verification_layers = ("seed", "tests-unit", "tests-integral", "manual")
    is_na = {}
    for layer in LAYERS:
        entry = layers.get(layer)
        if not isinstance(entry, dict):
            result.add("D09", "layer {} is missing".format(layer))
            is_na[layer] = None
            continue
        if entry.get("na") is True:
            if not _non_empty_str(entry.get("reason")):
                result.add("D09", "layer {} is N/A without reason".format(layer))
            is_na[layer] = True
            continue
        is_na[layer] = False
        if not _non_empty_str(entry.get("artifact")):
            result.add("D09", "layer {} artifact must be non-empty".format(layer))
        if not _non_empty_str(entry.get("evidence")):
            result.add("D09", "layer {} evidence must be non-empty".format(layer))
        justified_by = entry.get("justified_by")
        if not isinstance(justified_by, list) or not justified_by:
            result.add("D09", "{} missing justified_by".format(layer))
        else:
            for value in justified_by:
                if value == "verification":
                    if layer not in verification_layers:
                        result.add(
                            "D09",
                            "verification not allowed for {}".format(layer),
                        )
                elif not isinstance(value, str) or value.strip() not in ac_ids:
                    result.add(
                        "D09",
                        "{} justified_by references unknown {}".format(layer, value),
                    )

    if is_na.get("seed") is True and is_na.get("persistence") is False:
        result.add("D09", "seed cannot be N/A when persistence is present")
    if is_na.get("tests-unit") is True:
        result.add("D09", "tests-unit cannot be N/A")
    present = sum(
        1 for layer in ("persistence", "backend", "frontend") if is_na.get(layer) is False
    )
    if present >= 2 and is_na.get("tests-integral") is True:
        result.add("D09", "tests-integral cannot be N/A when 2+ layers are present")


def check_d10(frontmatter, repo, result):
    if frontmatter.get("status") != "done":
        return
    item = str(frontmatter.get("id", "")).strip()
    if not item:
        result.add("D10", "the closed ficha has no id to match a history entry")
        return
    epic = declared_epic(frontmatter)
    if not epic:
        result.add(
            "D10",
            "the ficha declares no epic (add `epic:` or a docs/epics/<epic>/ transversal)",
        )
        return
    matches = [
        path
        for path in entries(repo, epic)
        if os.path.basename(path) == item
        or os.path.basename(path).startswith(item + "-")
    ]
    if not matches:
        result.add("D10", "no history entry .akuri/history/{}/{}-*/".format(epic, item))
        return
    for path in matches:
        for fail in validate(path, epic=epic)[0]:
            result.add("D10", fail)


def check_story(repo, frontmatter, execute, strict):
    result = Result()
    warnings = []

    status = frontmatter.get("status")
    if status != "done":
        result.add("D01", "status must be done (got {!r})".format(status))

    evidence = _mapping(frontmatter.get("evidence"))
    check_d02(evidence, frontmatter, result)
    check_d03(evidence, repo, execute, result)

    if is_git_work_tree(repo):
        scope_fails, _scope_warnings = check_scope(repo, frontmatter)
        for fail in scope_fails:
            result.add("D04", fail)
    elif strict:
        result.add("D04", "sin repo git; alcance sin verificar")
    else:
        warnings.append("D04: WARN sin repo git; alcance sin verificar")

    check_d05(evidence, result)
    check_d06(evidence, result)
    check_d07(evidence, result)
    check_d08(frontmatter, result)
    check_d09(frontmatter, result)
    check_d10(frontmatter, repo, result)
    return result, warnings


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--repo", required=True)
    parser.add_argument("--execute", dest="execute", action="store_true", default=True)
    parser.add_argument("--no-execute", dest="execute", action="store_false")
    parser.add_argument("--strict", action="store_true")
    args = parser.parse_args()

    repo = os.path.abspath(args.repo)
    path = os.path.join(repo, ".akuri", "on-course.md")
    if not os.path.isfile(path):
        print("PASS (sin ficha: nada en curso)")
        return 0

    frontmatter, _body = load_story(path)
    result, warnings = check_story(repo, frontmatter, args.execute, args.strict)

    if result.ok:
        print("PASS on-course")
    else:
        print("FAIL on-course")
    for warning in warnings:
        print("  {}".format(warning))
    for fail in result.fails:
        print("  {}".format(fail))
    return 0 if result.ok else 1


if __name__ == "__main__":
    sys.exit(main())

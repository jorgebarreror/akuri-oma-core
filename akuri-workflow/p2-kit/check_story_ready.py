import argparse
import os
import re
import sys

from work_lib import Result, has_path_like, load_story, section_headers

BANNED_ACTORS = {
    "developer",
    "system",
    "database",
    "desarrollador",
    "sistema",
    "base de datos",
    "backend",
}
VACUOUS_THEN = {"funciona", "works", "correctamente", "correctly", "sin errores", "ok"}
TEST_LEVELS = {"endpoint", "service", "component", "unit", "e2e"}
RULE_ID_RE = re.compile(r"[a-z0-9-]+\.R\d+")


def _non_empty_str(value):
    return isinstance(value, str) and bool(value.strip())


def check_story(repo, frontmatter):
    result = Result()

    if frontmatter.get("doc-type") != "STORY":
        result.add("S01", "doc-type must be STORY")

    if frontmatter.get("status") != "ready":
        result.add("S02", "status must be ready")

    value_test = frontmatter.get("value_test")
    if not isinstance(value_test, dict):
        result.add("S03", "value_test must be a mapping")
    else:
        for key in ("who", "can", "before"):
            if not _non_empty_str(value_test.get(key)):
                result.add("S03", "value_test.{} must be non-empty".format(key))
        who = value_test.get("who")
        if _non_empty_str(who) and who.strip().lower() in BANNED_ACTORS:
            result.add("S03", "value_test.who must not be an internal actor ({})".format(who))

    acceptance = frontmatter.get("acceptance")
    ac_ids = []
    if not isinstance(acceptance, list):
        result.add("S04", "acceptance must be a list")
    else:
        if not 2 <= len(acceptance) <= 3:
            result.add("S04", "acceptance must have 2..3 items, got {}".format(len(acceptance)))
        for idx, ac in enumerate(acceptance):
            if not isinstance(ac, dict):
                result.add("S05", "acceptance[{}] must be a mapping".format(idx))
                continue
            for key in ("id", "given", "when", "then"):
                value = ac.get(key)
                if not _non_empty_str(value):
                    result.add("S05", "acceptance[{}].{} must be non-empty".format(idx, key))
                elif key != "id" and len(value.strip()) < 12:
                    result.add("S05", "acceptance[{}].{} must be >= 12 chars".format(idx, key))
            ac_id = ac.get("id")
            if _non_empty_str(ac_id):
                if not re.match(r"^AC-\d+$", ac_id):
                    result.add("S05", "invalid AC id {!r}".format(ac_id))
                if ac_id in ac_ids:
                    result.add("S05", "duplicate AC id {}".format(ac_id))
                ac_ids.append(ac_id)

            then = ac.get("then")
            if _non_empty_str(then):
                lowered = then.strip().lower()
                if lowered in VACUOUS_THEN or lowered.startswith("funciona") or lowered.startswith("works"):
                    result.add("S06", "AC {} then is vacuous: {!r}".format(ac_id or idx, then))

    tests = frontmatter.get("tests")
    if isinstance(tests, list):
        covered = set()
        for test in tests:
            if isinstance(test, dict) and _non_empty_str(test.get("ac")):
                covered.add(test.get("ac").strip())
        manual = frontmatter.get("manual_verification")
        manual_texts = []
        if isinstance(manual, list):
            for entry in manual:
                if isinstance(entry, str):
                    manual_texts.append(entry)
                elif isinstance(entry, dict):
                    if _non_empty_str(entry.get("ac")):
                        covered.add(entry.get("ac").strip())
                    for value in entry.values():
                        if isinstance(value, str):
                            manual_texts.append(value)
        for ac_id in ac_ids:
            if ac_id in covered:
                continue
            pattern = re.compile(r"(?<![\w-]){}(?!\d)".format(re.escape(ac_id)))
            if any(pattern.search(text) for text in manual_texts):
                continue
            result.add("S07", "AC {} has no test or manual verification".format(ac_id))

    out_of_scope = frontmatter.get("out_of_scope")
    if not isinstance(out_of_scope, list) or not out_of_scope:
        result.add("S08", "out_of_scope must be a non-empty list")

    plan = frontmatter.get("plan")
    if not isinstance(plan, list):
        result.add("S09", "plan must be a list")
    else:
        if not 1 <= len(plan) <= 5:
            result.add("S09", "plan must have 1..5 items, got {}".format(len(plan)))
        for idx, step in enumerate(plan):
            if has_path_like(step):
                result.add("S09", "plan[{}] contains path-like content".format(idx))

    scope = frontmatter.get("scope")
    if not isinstance(scope, dict) or not isinstance(scope.get("paths"), list) or not scope.get("paths"):
        result.add("S10", "scope.paths must be a non-empty list")

    budget = frontmatter.get("budget")
    if not isinstance(budget, dict):
        result.add("S11", "budget must be a mapping")
    else:
        for key, limit in (("max_files", 3), ("max_changed_lines", 50), ("max_attempts", 2)):
            value = budget.get(key)
            if not isinstance(value, int) or isinstance(value, bool):
                result.add("S11", "budget.{} must be an integer".format(key))
            elif value > limit:
                result.add("S11", "budget.{} {} exceeds {}".format(key, value, limit))

    if not isinstance(tests, list) or not tests:
        result.add("S12", "tests must be a non-empty list")
    else:
        for idx, test in enumerate(tests):
            if not isinstance(test, dict):
                result.add("S12", "tests[{}] must be a mapping".format(idx))
                continue
            for key in ("name", "ac"):
                if not _non_empty_str(test.get(key)):
                    result.add("S12", "tests[{}].{} must be non-empty".format(idx, key))
            if test.get("level") not in TEST_LEVELS:
                result.add("S12", "tests[{}].level is invalid".format(idx))

    dual_state = frontmatter.get("dual_state")
    if not isinstance(dual_state, dict):
        result.add("S13", "dual_state must be a mapping")
    else:
        if not _non_empty_str(dual_state.get("record_status")):
            result.add("S13", "dual_state.record_status must be non-empty")
        workflow = dual_state.get("workflow_status")
        if isinstance(workflow, str):
            if workflow != "none":
                result.add("S13", "dual_state.workflow_status must be 'none' or a mapping")
        elif isinstance(workflow, dict):
            if not _non_empty_str(workflow.get("enum")):
                result.add("S13", "dual_state.workflow_status.enum must be non-empty")
            if not isinstance(workflow.get("states"), list) or not workflow.get("states"):
                result.add("S13", "dual_state.workflow_status.states must be a non-empty list")
        else:
            result.add("S13", "dual_state.workflow_status must be 'none' or a mapping")

    audit_fields = frontmatter.get("audit_fields")
    layers = frontmatter.get("layers")
    persistence = layers.get("persistence") if isinstance(layers, dict) else None
    persistence_is_na = False
    if isinstance(persistence, str):
        persistence_is_na = persistence.strip() == "na"
    elif isinstance(persistence, dict):
        persistence_is_na = persistence.get("status") == "na"
    if audit_fields not in {"full", "exempt", "none"}:
        result.add("S14", "audit_fields must be full, exempt or none")
    elif audit_fields == "none" and not persistence_is_na:
        result.add("S14", "audit_fields none requires layers.persistence na")
    elif audit_fields == "exempt":
        warnings_ref = frontmatter.get("warnings_ref")
        if not _non_empty_str(warnings_ref):
            result.add("S14", "audit_fields exempt requires warnings_ref")
        elif not os.path.isfile(os.path.join(repo, warnings_ref)):
            result.add("S14", "warnings_ref {} does not exist".format(warnings_ref))

    transversal = frontmatter.get("transversal")
    headers = None
    if not _non_empty_str(transversal):
        result.add("S15", "transversal must be non-empty")
    else:
        try:
            with open(os.path.join(repo, transversal), encoding="utf-8") as fh:
                headers = section_headers(fh.read())
        except OSError:
            result.add("S15", "transversal file {} is missing".format(transversal))
    advances = frontmatter.get("advances")
    if not isinstance(advances, list) or not advances:
        result.add("S15", "advances must be a non-empty list")
    elif headers is not None:
        for advance in advances:
            if advance not in headers:
                result.add("S15", "advance {} is not a transversal SECTION header".format(advance))

    texts = []
    if isinstance(plan, list):
        texts.extend(step for step in plan if isinstance(step, str))
    story_field = frontmatter.get("story")
    if isinstance(story_field, str):
        texts.append(story_field)
    for text in texts:
        if RULE_ID_RE.search(text) or "/api/" in text or "src/" in text:
            result.add("S18", "plan/story contains forbidden rule id, /api/ or src/")
            break

    if frontmatter.get("type") == "fix":
        if not _non_empty_str(frontmatter.get("repro")):
            result.add("S19", "fix story requires non-empty repro")

    open_questions = frontmatter.get("open_questions")
    if not isinstance(open_questions, list):
        result.add("S20", "open_questions missing")
    elif open_questions:
        result.add("S20", "unresolved questions: {}".format(", ".join(str(q) for q in open_questions)))

    return result


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--repo", required=True)
    args = parser.parse_args()

    repo = os.path.abspath(args.repo)
    path = os.path.join(repo, ".akuri", "on-course.md")
    if not os.path.isfile(path):
        print("PASS (sin ficha: nada en curso)")
        return 0

    frontmatter, _body = load_story(path)
    return check_story(repo, frontmatter).render("on-course")


if __name__ == "__main__":
    sys.exit(main())

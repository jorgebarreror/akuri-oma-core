#!/usr/bin/env python3
"""Deterministic checker for a filled engineering-tool declaration.

Usage: check.py <artifact.md>  -> prints PASS/FAIL, exit 0/1.

A declaration is conforming when every declared field is present and non-empty,
the artifact carries a `> File:` header, no placeholder remains, AND the
declaration matches reality ("declared = built", L1 rule 9):

  - the interface binary/command resolves (absolute path exists, or the first
    token resolves via shutil.which);
  - the config-location file exists and its text mentions the declared tool-id.

This is the L1 rule 9 guarantee: probabilistic proposes, this script guarantees.
"""
import os, re, shutil, sys

REQUIRED_FIELDS = ["tool-id", "purpose", "kind", "interface", "config-location",
                   "depends-on", "compliance"]

VALID_KINDS = ["mcp-server", "memory", "code-intelligence", "cli", "agent"]

PLACEHOLDERS = ["_fill here_", "<tool>", "<name>", "<path>", "TODO:"]


def _field_value(text, field):
    """Return the value following a bold **field** marker, cleaned, or None."""
    m = re.search(r"\*\*%s\*\*\s*[-:]?\s*(.+?)(?=\n\s*\d+\.\s*\*\*|\n\s*\*\*|\Z)" % re.escape(field), text, re.IGNORECASE | re.DOTALL)
    if not m:
        return None
    val = m.group(1).strip()
    val = re.sub(r"^[—–-]\s*", "", val)
    val = val.strip("`").strip()
    return val


def _resolve_interface(interface):
    """Return True if the interface command resolves on this system."""
    if not interface:
        return False
    first = interface.split()[0].strip().strip('"').strip("'")
    if first.startswith("docker") or first.startswith("npx") or first.startswith("node"):
        return shutil.which(first) is not None
    expanded = os.path.expanduser(first)
    return os.path.isfile(expanded) or shutil.which(first) is not None


def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check.py <artifact.md>"); return 1
    path = sys.argv[1]
    try:
        with open(path) as f:
            text = f.read()
    except OSError as e:
        print("FAIL: cannot read %s: %s" % (path, e)); return 1

    errs = []
    if not re.search(r">\s*File:\s*\S+", text):
        errs.append("missing File: header self-declaration")

    values = {}
    for fld in REQUIRED_FIELDS:
        val = _field_value(text, fld)
        if not val:
            errs.append("missing or empty field: %s" % fld)
            continue
        values[fld] = val
        if val.lower() in ("_fill here_", "todo:"):
            errs.append("field left empty: %s" % fld)

    for pat in PLACEHOLDERS:
        if pat in text:
            errs.append("leftover placeholder: %s" % pat)

    kind = values.get("kind", "")
    if kind and kind not in VALID_KINDS:
        errs.append("invalid kind '%s' (must be one of %s)" % (kind, "|".join(VALID_KINDS)))

    # declared = built: interface resolves and config-location declares the tool-id
    interface = values.get("interface", "")
    if interface and not _resolve_interface(interface):
        errs.append("declared=built FAIL: interface does not resolve on this system: %s" % interface)

    cfg = values.get("config-location", "")
    tool_id = values.get("tool-id", "")
    if cfg:
        for loc in re.split(r"[,\n]+", cfg):
            loc = loc.strip().strip("`").strip()
            if not loc:
                continue
            cfg_path = os.path.expanduser(loc.split()[0].strip('"').strip("'"))
            if not os.path.isfile(cfg_path):
                errs.append("declared=built FAIL: config-location not found: %s" % cfg_path)
            else:
                with open(cfg_path) as f:
                    cfg_text = f.read()
                if tool_id and tool_id.replace("engineering-tool.", "") not in cfg_text:
                    errs.append("declared=built FAIL: config-location %s does not declare tool-id '%s'" % (cfg_path, tool_id))

    if errs:
        for e in errs:
            print("FAIL:", e)
        return 1
    print("PASS: artifact is a conforming Engineering-Tool declaration (declared = built)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
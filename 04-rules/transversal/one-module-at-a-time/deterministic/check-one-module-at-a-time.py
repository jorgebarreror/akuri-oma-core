#!/usr/bin/env python3
"""Deterministic checker for the One-Module-at-a-Time rule (L1 transversal).

Guarantee (L1 rule 9): module operations (audit, create, fix) run ONE module
at a time. A second module's operation must not start while a first module's
operation is in flight.

Usage:
  check-one-module-at-a-time.py <operations-log>
    <operations-log> is the run evidence: one line per module operation with
    a module name, a start time and an end time. Two formats are accepted:

      JSON  -> an array of {"module": str, "start": str, "end": str}
               (start/end ISO-8601 or epoch-seconds float/int)
      TEXT  -> one line per operation:
                 module <name> start <ts> end <ts>
               (ts is ISO-8601, or epoch seconds)

Exit 0 PASS / 1 FAIL.

Verdict logic:
  - parse every operation into (module, start, end); any line that cannot be
    parsed => FAIL (malformed evidence).
  - sort by (start, end).
  - scan in order; if the current operation's start is BEFORE the running
    maximum end AND its module differs from the module that owns that maximum
    => the two modules overlap => FAIL.
  - operations of the SAME module are allowed to be sequential steps and are
    never flagged (intra-module ordering is the module's own business).
"""
import json
import re
import sys

try:
    from datetime import datetime
except ImportError:  # pragma: no cover
    datetime = None


def parse_ts(raw):
    """Return a float timestamp from ISO-8601 or epoch seconds."""
    raw = str(raw).strip()
    try:
        return float(raw)
    except ValueError:
        pass
    if datetime is not None:
        try:
            return datetime.fromisoformat(raw).timestamp()
        except ValueError:
            pass
    raise ValueError("cannot parse timestamp: %r" % raw)


def parse_log(path):
    """Parse the operations log into a list of (module, start, end)."""
    with open(path, encoding="utf-8") as fh:
        text = fh.read()
    text = text.strip()
    if not text:
        return []
    if text[0] in "[{":
        data = json.loads(text)
        ops = []
        for item in data:
            if not isinstance(item, dict) or "module" not in item:
                raise ValueError("JSON item missing 'module': %r" % (item,))
            if "start" not in item or "end" not in item:
                raise ValueError("JSON item missing start/end: %r" % (item,))
            ops.append((str(item["module"]), parse_ts(item["start"]), parse_ts(item["end"])))
        return ops
    line_re = re.compile(r"module\s+(\S+)\s+start\s+(\S+)\s+end\s+(\S+)", re.IGNORECASE)
    ops = []
    for line in text.splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        m = line_re.match(line)
        if not m:
            raise ValueError("malformed line: %r (expected: module <name> start <ts> end <ts>)" % line)
        ops.append((m.group(1), parse_ts(m.group(2)), parse_ts(m.group(3))))
    return ops


def main():
    if len(sys.argv) < 2:
        print("FAIL: usage: check-one-module-at-a-time.py <operations-log>")
        return 1
    path = sys.argv[1]
    try:
        ops = parse_log(path)
    except (OSError, ValueError, json.JSONDecodeError) as e:
        print("FAIL: cannot read operations log %s: %s" % (path, e))
        return 1

    # Single module (or empty) is trivially compliant.
    modules = {m for m, _, _ in ops}
    if len(modules) <= 1:
        print("PASS: %d operation(s) on %d module(s) — no cross-module interleaving possible" %
              (len(ops), len(modules)))
        return 0

    ordered = sorted(ops, key=lambda o: (o[1], o[2]))
    # (module, end) that owns the running maximum end so far.
    running_max = None
    for module, start, end in ordered:
        if running_max is not None and start < running_max[1]:
            if module != running_max[0]:
                print("FAIL: overlapping operations on different modules: "
                      "%s [%s] overlaps %s [running max end]" % (module, start, running_max[0]))
                print("  => module operations MUST run one at a time; a second module's")
                print("     operation must not start while a first is in flight.")
                return 1
        if running_max is None or end > running_max[1]:
            running_max = (module, end)

    print("PASS: %d operation(s) across %d module(s) — all strictly sequential" %
          (len(ops), len(modules)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
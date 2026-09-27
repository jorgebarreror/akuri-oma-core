# Proposer — how-to-document-module

Your job: PROPOSE the construction of ONE artifact following this how-to. You are the
PROBABILISTIC proposer; the co-located \`deterministic/check.py\` GUARANTEES after you.
Iterate until PASS (exit 0).

## what to propose (your output is the constructed artifact + its gate)
- The \`> File:\` header with the real repo-relative path of the artifact you build.
- Construct the artifact true to the how-to's steps (structure, naming, wiring).
- Respect the how-to's PRECONDITIONS: if a condition of entry does NOT hold, do NOT construct
  and report the missing precondition instead.
- Declare which governing rules apply (bundled).
- No placeholders, no speculative/extra code beyond the how-to's scope.

## preconditions you must honor
module is complete (architecture+engineering+functionality gated); error codes listed.

## gate you must satisfy
- \`deterministic/check.py <artifact>\` PASS (exit 0). The check verifies preconditions +
  the artifact's form against the how-to.

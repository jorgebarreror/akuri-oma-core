# git pack

Commit-message conventions for git, as a frozen library element.

- Rule: [`rules/commits/conventional-commit-message/conventional-commit-message.md`](rules/commits/conventional-commit-message/conventional-commit-message.md)
- Ruleset: [`rulesets/commits.ruleset.md`](rulesets/commits.ruleset.md)

The gate reads a message (argument, file or the last commit of a repo) and returns
PASS/FAIL. It never rewrites history and never commits.

```bash
python3 rules/commits/conventional-commit-message/deterministic/check-commit-msg.py --message "feat(git): add the commit gate"
python3 rules/commits/conventional-commit-message/deterministic/check-commit-msg.py --path .
```

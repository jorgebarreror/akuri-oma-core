#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-create-domain-errors.

Creates `domain/errors/{entity}.errors.ts` + barrel `domain/errors/index.ts` and
updates `docs/error-catalog.md` (bilingual). All error classes extend the SHARED
base hierarchy (@/platform-services/utility/domain/errors). Idempotent.
MASTER-DETAIL supported via --detail.

Usage:
    build.py --module-dir <abs> --entity <Name> [--detail <DetailName>]

Exit 0 on success / 1 on invalid conditions.
"""
import argparse, os, re, sys


def t2p(name):
    return "".join(part.capitalize() for part in re.split(r"[-_]", name.strip()))


def errors_content(name):
    p = t2p(name)
    lower = name.replace("-", " ").replace("_", " ").lower()
    en = name.replace("-", " ").title()
    return (
        "/** en: %s domain errors | es: errores de dominio de %s */\n" % (p, p)
        + "import { NotFoundError, ValidationError, ConflictError, ForbiddenError } from '@/shared/contracts/errors';\n\n"
        + "export class %sNotFoundError extends NotFoundError {\n"
        "  constructor(id: string) {\n"
        "    super('%s', id);\n"
        "    this.i18n = { en: `%s with ID ${id} not found`, es: `%s con ID ${id} no encontrado` };\n"
        "    this.name = '%sNotFoundError';\n"
        "  }\n"
        "}\n" % (p, p, en, p, p)
        + "export class %sDuplicateError extends ConflictError {\n"
        "  constructor(msg: string) {\n"
        "    super(msg);\n"
        "    this.i18n = { en: msg, es: msg };\n"
        "    this.name = '%sDuplicateError';\n"
        "  }\n"
        "}\n" % (p, p)
        + "export class %sValidationError extends ValidationError {\n"
        "  constructor(msg: string) {\n"
        "    super(msg);\n"
        "    this.i18n = { en: msg, es: msg };\n"
        "    this.name = '%sValidationError';\n"
        "  }\n"
        "}\n" % (p, p)
        + "export class %sForbiddenError extends ForbiddenError {\n"
        "  constructor(msg: string) {\n"
        "    super(msg);\n"
        "    this.i18n = { en: msg, es: msg };\n"
        "    this.name = '%sForbiddenError';\n"
        "  }\n"
        "}\n" % (p, p)
    )


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--module-dir", required=True)
    ap.add_argument("--entity", required=True)
    ap.add_argument("--detail", help="optional detail entity for MASTER-DETAIL")
    args = ap.parse_args()

    md = os.path.abspath(args.module_dir)
    err_dir = os.path.join(md, "domain", "errors")
    os.makedirs(err_dir, exist_ok=True)
    docs_dir = os.path.join(md, "docs")
    os.makedirs(docs_dir, exist_ok=True)

    names = [args.entity]
    if args.detail:
        names.append(args.detail)
    created = []
    exports = []
    for name in names:
        p = t2p(name)
        snake = re.sub(r"-", "_", name)
        ef = os.path.join(err_dir, snake + ".errors.ts")
        if os.path.exists(ef):
            print("already exists (idempotent): %s.errors.ts" % snake)
        else:
            with open(ef, "w") as f:
                f.write(errors_content(name))
            created.append(snake + ".errors.ts")
        exports.append("export * from './%s.errors';\n" % snake)

    idx = os.path.join(err_dir, "index.ts")
    if not os.path.exists(idx):
        with open(idx, "w") as f:
            f.write("".join(exports))
        created.append("index.ts")
    else:
        # append any missing exports
        cur = open(idx).read()
        missing = [e for e in exports if e not in cur]
        if missing:
            with open(idx, "a") as f:
                f.write("".join(missing))
            created.append("index.ts (updated)")

    # error-catalog (bilingual)
    cat = os.path.join(docs_dir, "error-catalog.md")
    rows = []
    for name in names:
        p = t2p(name)
        rows.append("| %sNotFoundError | NOT_FOUND | 404 | %s not found | %s no encontrado |" % (p, p, p))
        rows.append("| %sDuplicateError | CONFLICT | 409 | %s already exists | %s ya existe |" % (p, p, p))
        rows.append("| %sValidationError | VALIDATION_ERROR | 400 | Invalid input | Entrada inválida |" % p)
        rows.append("| %sForbiddenError | FORBIDDEN | 403 | Not allowed | No permitido |" % p)
    if not os.path.exists(cat):
        header = ("# Error Catalog — %s\n\n"
                  "> en: Domain errors for this module | es: Errores de dominio de este módulo\n\n"
                  "| Error | Code | HTTP | en | es |\n"
                  "|-------|------|------|----|----|\n" % re.sub(r"-", "_", args.entity))
        with open(cat, "w") as f:
            f.write(header + "\n".join(rows) + "\n")
        created.append("docs/error-catalog.md")
    else:
        # ensure the bilingual column header exists
        cur = open(cat).read()
        if "| en | es |" not in cur:
            # append a bilingual section
            with open(cat, "a") as f:
                f.write("\n## Bilingual errors\n\n| Error | Code | HTTP | en | es |\n|-------|------|------|----|----|\n" + "\n".join(rows) + "\n")
            created.append("docs/error-catalog.md (bilingual section appended)")

    if not created:
        print("PASS: domain errors already present, nothing created")
        return 0
    for c in created:
        print("created:", c)
    print("PASS: domain errors created")
    return 0


if __name__ == "__main__":
    sys.exit(main())
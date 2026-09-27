#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-document-module.

Creates `docs/README.md` + `docs/en.md` + `docs/es.md` + `docs/error-catalog.md`
(bilingual), following the how-to: English as the writing language, bilingual
`en:`/`es:` JSDoc, error codes catalogued. MASTER-DETAIL via --detail.

Usage:
    build.py --module-dir <abs> --entity <Name> [--detail <DetailName>]

Exit 0 on success / 1 on invalid conditions.
"""
import argparse, os, re, sys


def t2p(name):
    return "".join(part.capitalize() for part in re.split(r"[-_]", name.strip()))


def t2s(name):
    return re.sub(r"-", "_", name.strip())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--module-dir", required=True)
    ap.add_argument("--entity", required=True)
    ap.add_argument("--detail", help="optional detail entity for MASTER-DETAIL")
    args = ap.parse_args()

    md = os.path.abspath(args.module_dir)
    docs = os.path.join(md, "docs")
    os.makedirs(os.path.join(docs, "en"), exist_ok=True)
    os.makedirs(os.path.join(docs, "es"), exist_ok=True)

    p = t2p(args.entity)
    snake = t2s(args.entity)
    dp = t2p(args.detail) if args.detail else None
    dsnake = t2s(args.detail) if args.detail else None

    created = []

    # README.md
    readme = os.path.join(docs, "README.md")
    if not os.path.exists(readme):
        lines = [
            "# %s Module" % p,
            "",
            "> en: Purpose | es: Propósito",
            "",
            "This module implements the **%s** principal entity."
            % (p + (" with nested **%s** detail" % dp if dp else "")),
            "It follows the Akuri-OMA master-detail-crud rule: the detail is accessed",
            "through the master; no standalone detail endpoint.",
            "",
            "## Wiring",
            "",
            "- Domain: `%s.entity.ts`%s" % (snake, (" + `%s.entity.ts`" % dsnake) if dsnake else ""),
            "- Port: `%s.repository.port.ts` (DI token `%s_REPOSITORY`)" % (snake, snake.upper()),
            ("- Adapter: `infrastructure/repositories/%s.in-memory.repository.ts`" % snake),
            ("- Controller: `%s.controller.ts` (thin, bilingual swagger)" % snake.replace("_", "")),
            "- See `en/` and `es/` for the detailed reference.",
            "",
        ]
        with open(readme, "w") as f:
            f.write("\n".join(lines))
        created.append("docs/README.md")

    # en.md
    en = os.path.join(docs, "en", "en.md")
    if not os.path.exists(en):
        lines = [
            "# %s — English Reference" % p,
            "",
            "en: %s is the master of the %s principal entity. "
            "It has dual status: recordStatus (lifecycle) and workflowStatus (business process)."
            % (p, p + (" (with detail %s)" % dp if dp else "")),
            "",
        ]
        if dp:
            lines += [
                "## %s (detail)" % dp,
                "",
                "- belongs_to the %s (FK `%sId`, rule master-detail-crud)" % (p, p[0].lower() + p[1:]),
                "- no standalone find-all; listed via `GET /%ss/:id/items`"
                % (snake.replace("_", "-"),),
                "",
            ]
        with open(en, "w") as f:
            f.write("\n".join(lines))
        created.append("docs/en/en.md")

    # es.md
    es = os.path.join(docs, "es", "es.md")
    if not os.path.exists(es):
        lines = [
            "# %s — Referencia en Español" % p,
            "",
            "es: %s es el maestro de la entidad principal %s. "
            "Tiene doble estado: recordStatus (ciclo de vida) y workflowStatus (proceso de negocio)."
            % (p, p + (" (con detalle %s)" % dp if dp else "")),
            "",
        ]
        if dp:
            lines += [
                "## %s (detalle)" % dp,
                "",
                "- pertenece al %s (FK `%sId`, regla master-detail-crud)" % (p, p[0].lower() + p[1:]),
                "- sin find-all independiente; se lista vía `GET /%ss/:id/items`"
                % (snake.replace("_", "-"),),
                "",
            ]
        with open(es, "w") as f:
            f.write("\n".join(lines))
        created.append("docs/es/es.md")

    # error-catalog.md (bilingual rows, append for a detail entity if present)
    cat = os.path.join(docs, "error-catalog.md")
    if not os.path.exists(cat):
        header = ("# Error Catalog — %s\n\n"
                  "> en: Domain errors for this module | es: Errores de dominio de este módulo\n\n"
                  "| Error | Code | HTTP | i18n en | i18n es |\n"
                  "|-------|------|------|---------|---------|\n" % snake)
        with open(cat, "w") as f:
            f.write(header)
        created.append("docs/error-catalog.md")
    row_tmpl = "| %sNotFoundError | NOT_FOUND | 404 | %s not found | %s no encontrado |\n"
    cur = open(cat).read()
    names = [p] + ([dp] if dp else [])
    rows = []
    for n in names:
        r = row_tmpl % (n, n, n)
        if r.strip() not in cur:
            rows.append(r)
    if rows:
        with open(cat, "a") as f:
            f.write("".join(rows))
        created.append("docs/error-catalog.md (rows appended)")

    if not created:
        print("PASS: module documentation already present, nothing created")
        return 0
    for c in created:
        print("created:", c)
    print("PASS: module documentation created (bilingual)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
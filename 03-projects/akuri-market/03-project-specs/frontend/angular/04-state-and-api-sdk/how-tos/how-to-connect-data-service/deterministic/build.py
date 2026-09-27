#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-connect-data-service — ENGINEERING.

Fills the page's `business/data/<page>.data.service.ts` shell with the real backend
contact: injects the generated api-sdk controller service, exposes the CRUD use-case
set — list (read-all / PRIMARY LOAD), getById (read-one / SECONDARY LOAD), create,
update, delete — each a SEPARATE method (a write is never folded into a load), and
keeps the isMock switch (showcase static vs real akuri-back) with identical signatures.
Idempotent, non-destructive (fills only an empty shell).

Usage:
    build.py --root <monorepo-root> --instance <kebab-name> --app-root <app-shell> \
             --page <kebab-page> --controller <api-sdk-controller> \
             --list <op> --get <op> --create <op> --update <op> --delete <op>

Exit 0 on success / 1 on an invalid condition of entry.
"""
import argparse, os, re, sys

def valid_kebab(name):
    return bool(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name or ""))


def is_shell(path):
    try:
        t = open(path).read()
    except OSError:
        return True
    return "export class" in t and "private readonly" not in t and "isMock" not in t


def main():
    ap = argparse.ArgumentParser(description="Deterministic builder")
    ap.add_argument("--root", required=True)
    ap.add_argument("--instance", required=True, help="the instance under the root (decided by the orchestrator — how-tos never assume an instance)")
    ap.add_argument("--app-root", required=True,
                    help="relative path from the instance root to its app-shell (decided by the orchestrator, never defaulted)")
    ap.add_argument("--page", required=True)
    ap.add_argument("--controller", required=True, help="api-sdk controller service class, e.g. 'AppointmentsService'")
    ap.add_argument("--list", required=True, help="api-sdk list method suffix, e.g. 'List'")
    ap.add_argument("--get", required=True, help="api-sdk get-by-id method suffix, e.g. 'GetById'")
    ap.add_argument("--create", required=True, help="api-sdk create method suffix, e.g. 'Create'")
    ap.add_argument("--update", required=True, help="api-sdk update method suffix, e.g. 'Update'")
    ap.add_argument("--delete", required=True, help="api-sdk delete method suffix, e.g. 'Delete'")
    args = ap.parse_args()

    root = os.path.abspath(args.root)
    target = os.path.join(root, args.instance)
    app_root_path = os.path.join(target, args.app_root)

    if not os.path.isfile(os.path.join(target, "angular.json")):
        print("FAIL: workspace '%s' not bootstrapped (no angular.json)" % target)
        return 1
    if not valid_kebab(args.instance):
        print("FAIL: instance name '%s' is not kebab-case" % args.instance)
        return 1
    if not valid_kebab(args.page):
        print("FAIL: page name '%s' is not kebab-case" % args.page)
        return 1
    if not re.fullmatch(r"^[A-Z][A-Za-z0-9]*Service$", args.controller):
        print("FAIL: --controller '%s' must be the api-sdk Service class name (e.g. 'AppointmentsService')" % args.controller)
        return 1

    data_dir = os.path.join(app_root_path, "modules", args.page, "business", "data")
    stem = args.page  # A3 convention: kebab file names (e.g. connection-demo.data.service.ts)
    cls_stem = "".join(p.capitalize() for p in args.page.split("-"))
    path = os.path.join(data_dir, stem + ".data.service.ts")
    if not os.path.isfile(path):
        print("FAIL: data service missing; run how-to-create-page first (%s absent)" % path)
        return 1
    if not os.path.isdir(os.path.join(app_root_path, "shared", "api-sdk", "generated")):
        print("FAIL: api-sdk not generated; run how-to-populate-api-sdk first")
        return 1
    if not is_shell(path):
        print("PASS: data service '%s' already connected, nothing to do" % args.page)
        return 0

    cls = cls_stem + "DataService"
    controller = args.controller
    ops = {
        "list": args.list,
        "getById": args.get,
        "create": args.create,
        "update": args.update,
        "delete": args.delete,
    }
    # controller method names: lowercase controller stem + op
    ctrl_stem = re.sub(r"Service$", "", controller)  # e.g. Appointments
    def m(op):  # appointmentControllerList
        return ctrl_stem[0].lower() + ctrl_stem[1:] + "Controller" + op

    src = (
        "import { Injectable, inject } from '@angular/core';\n"
        "import { Observable, of, delay } from 'rxjs';\n"
        "import { " + controller + " } from '@shared/api-sdk';\n"
        "import { ThemeService } from '@shared';\n\n"
        "/**\n"
        " * " + cls + " — OMA business/data: the page's SOLE backend contact (api-sdk-only-contact).\n"
        " * CRUD use-case set — list (read-all, PRIMARY LOAD), getById (read-one, SECONDARY LOAD),\n"
        " * create, update, delete — each SEPARATE; a write is never folded into a load\n"
        " * (api-sdk-load-post-pattern). isMock keeps showcase/static vs real akuri-back.\n"
        " */\n"
        "@Injectable()\n"
        "export class " + cls + " {\n"
        "  private readonly api = inject(" + controller + ");\n"
        "  private readonly theme = inject(ThemeService);\n\n"
        "  private get isMock(): boolean { return this.theme.isMockData(); }\n\n"
        "  /** USE CASE read-all — PRIMARY LOAD (page init list) */\n"
        "  list(params?: unknown): Observable<unknown> {\n"
        "    if (this.isMock) return of([]).pipe(delay(300));\n"
        "    return this.api." + m(ops["list"]) + "(params);\n"
        "  }\n\n"
        "  /** USE CASE read-one — SECONDARY LOAD (fetch one item by id) */\n"
        "  getById(id: string): Observable<unknown> {\n"
        "    if (this.isMock) return of({ id }).pipe(delay(200));\n"
        "    return this.api." + m(ops["getById"]) + "(id);\n"
        "  }\n\n"
        "  /** USE CASE create — WRITE (separate from loads) */\n"
        "  create(payload: unknown): Observable<unknown> {\n"
        "    if (this.isMock) return of(payload).pipe(delay(400));\n"
        "    return this.api." + m(ops["create"]) + "(payload);\n"
        "  }\n\n"
        "  /** USE CASE update — WRITE (separate from loads) */\n"
        "  update(id: string, payload: unknown): Observable<unknown> {\n"
        "    if (this.isMock) return of({ id, ...(payload as object) }).pipe(delay(400));\n"
        "    return this.api." + m(ops["update"]) + "(id, payload);\n"
        "  }\n\n"
        "  /** USE CASE delete — WRITE (separate from loads) */\n"
        "  delete(id: string): Observable<unknown> {\n"
        "    if (this.isMock) return of({ id }).pipe(delay(400));\n"
        "    return this.api." + m(ops["delete"]) + "(id);\n"
        "  }\n"
        "}\n"
    )
    open(path, "w").write(src)
    print("made: business/data/%s.data.service.ts (CRUD set: %s -> %s)" % (
        stem, controller, ", ".join(m(o) for o in [ops["list"], ops["getById"], ops["create"], ops["update"], ops["delete"]])))
    return 0


if __name__ == "__main__":
    sys.exit(main())
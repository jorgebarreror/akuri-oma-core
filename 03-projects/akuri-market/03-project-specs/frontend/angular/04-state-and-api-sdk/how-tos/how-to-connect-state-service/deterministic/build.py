#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-connect-state-service — ENGINEERING.

Fills the page's `business/state/<page>.state.service.ts` shell with the page LIFECYCLE
use-case set: PRIMARY LOAD on init (constructor), SECONDARY LOAD (read-one / params),
refresh, and the three WRITE submit paths (create / update / delete). Consumes ONLY the
page data service, exposes data/loading/error/submitting/outcome signals.
Idempotent, non-destructive (fills only an empty shell).

Usage:
    build.py --root <monorepo-root> --instance <kebab-name> --app-root <app-shell> \
             --page <kebab-page>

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
    return "export class" in t and "loading" not in t and "subscribe" not in t


def main():
    ap = argparse.ArgumentParser(description="Deterministic builder")
    ap.add_argument("--root", required=True)
    ap.add_argument("--instance", required=True, help="the instance under the root (decided by the orchestrator — how-tos never assume an instance)")
    ap.add_argument("--app-root", required=True,
                    help="relative path from the instance root to its app-shell (decided by the orchestrator, never defaulted)")
    ap.add_argument("--page", required=True)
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

    stem = args.page  # A3 convention: kebab file names (e.g. connection-demo.data.service.ts)
    cls_stem = "".join(p.capitalize() for p in args.page.split("-"))
    state_dir = os.path.join(app_root_path, "modules", args.page, "business", "state")
    data_path = os.path.join(app_root_path, "modules", args.page, "business", "data", stem + ".data.service.ts")
    path = os.path.join(state_dir, stem + ".state.service.ts")
    if not os.path.isfile(path):
        print("FAIL: state service missing; run how-to-create-page first (%s absent)" % path)
        return 1
    if not os.path.isfile(data_path):
        print("FAIL: data service not connected; run how-to-connect-data-service first")
        return 1
    data_src = open(data_path).read()
    # the data service must expose the CRUD set the lifecycle consumes
    for meth in ("list(", "getById(", "create(", "update(", "delete("):
        if meth not in data_src:
            print("FAIL: data service not connected (missing %s); run how-to-connect-data-service with the CRUD set" % meth)
            return 1
    if not is_shell(path):
        print("PASS: state service '%s' already connected, nothing to do" % args.page)
        return 0

    cls = cls_stem + "StateService"
    data_cls = cls_stem + "DataService"

    src = (
        "import { Injectable, inject, signal } from '@angular/core';\n"
        "import { " + data_cls + " } from '../data/" + stem + ".data.service';\n\n"
        "/**\n"
        " * " + cls + " — OMA business/state: owns the page LIFECYCLE use-case set.\n"
        " * PRIMARY LOAD on init (constructor), SECONDARY LOAD (read-one / params) and refresh\n"
        " * share the same transition; WRITE use cases (create / update / delete) each have a\n"
        " * submit path. Consumes ONLY the data service (api-sdk-state-pattern).\n"
        " */\n"
        "@Injectable()\n"
        "export class " + cls + " {\n"
        "  private readonly data = inject(" + data_cls + ");\n\n"
        "  private readonly _items = signal<unknown[]>([]);\n"
        "  private readonly _detail = signal<unknown | null>(null);\n"
        "  private readonly _loading = signal(false);\n"
        "  private readonly _error = signal<string | null>(null);\n"
        "  private readonly _submitting = signal(false);\n"
        "  private readonly _submitted = signal(false);\n\n"
        "  readonly items = this._items.asReadonly();\n"
        "  readonly detail = this._detail.asReadonly();\n"
        "  readonly loading = this._loading.asReadonly();\n"
        "  readonly error = this._error.asReadonly();\n"
        "  readonly submitting = this._submitting.asReadonly();\n"
        "  readonly submitted = this._submitted.asReadonly();\n\n"
        "  constructor() { this.loadItems(); } // PRIMARY LOAD on init\n\n"
        "  loadItems(): void { // LIFECYCLE: PRIMARY + refresh share this transition\n"
        "    this._loading.set(true);\n"
        "    this._error.set(null);\n"
        "    this.data.list({}).subscribe({\n"
        "      next: (res) => { this._items.set(res as unknown[]); this._loading.set(false); },\n"
        "      error: (err) => { this._error.set(this.mapError(err)); this._loading.set(false); },\n"
        "    });\n"
        "  }\n\n"
        "  loadDetail(id: string): void { // LIFECYCLE: SECONDARY LOAD (read-one)\n"
        "    this._loading.set(true);\n"
        "    this._error.set(null);\n"
        "    this.data.getById(id).subscribe({\n"
        "      next: (res) => { this._detail.set(res); this._loading.set(false); },\n"
        "      error: (err) => { this._error.set(this.mapError(err)); this._loading.set(false); },\n"
        "    });\n"
        "  }\n\n"
        "  submitCreate(payload: unknown): void { // WRITE use case: create\n"
        "    this._submitting.set(true);\n"
        "    this._submitted.set(false);\n"
        "    this.data.create(payload).subscribe({\n"
        "      next: () => { this._submitted.set(true); this._submitting.set(false); this.loadItems(); },\n"
        "      error: (err) => { this._error.set(this.mapError(err)); this._submitting.set(false); },\n"
        "    });\n"
        "  }\n\n"
        "  submitUpdate(id: string, payload: unknown): void { // WRITE use case: update\n"
        "    this._submitting.set(true);\n"
        "    this._submitted.set(false);\n"
        "    this.data.update(id, payload).subscribe({\n"
        "      next: () => { this._submitted.set(true); this._submitting.set(false); this.loadItems(); },\n"
        "      error: (err) => { this._error.set(this.mapError(err)); this._submitting.set(false); },\n"
        "    });\n"
        "  }\n\n"
        "  submitDelete(id: string): void { // WRITE use case: delete\n"
        "    this._submitting.set(true);\n"
        "    this._submitted.set(false);\n"
        "    this.data.delete(id).subscribe({\n"
        "      next: () => { this._submitted.set(true); this._submitting.set(false); this.loadItems(); },\n"
        "      error: (err) => { this._error.set(this.mapError(err)); this._submitting.set(false); },\n"
        "    });\n"
        "  }\n\n"
        "  private mapError(err: unknown): string {\n"
        "    const e = err as { error?: { message?: string }; message?: string; status?: number };\n"
        "    if (e?.error?.message) return e.error.message;\n"
        "    if (e?.message) return e.message;\n"
        "    if (e?.status === 401) return 'Unauthorized';\n"
        "    return 'Request failed';\n"
        "  }\n"
        "}\n"
    )
    open(path, "w").write(src)
    print("made: business/state/%s.state.service.ts (lifecycle: primary load + refresh + secondary + create/update/delete submit)" % stem)
    return 0


if __name__ == "__main__":
    sys.exit(main())
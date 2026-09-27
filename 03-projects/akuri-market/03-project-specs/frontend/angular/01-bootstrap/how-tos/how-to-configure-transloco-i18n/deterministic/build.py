#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-configure-transloco-i18n — ENGINEERING.

Scaffolds the Transloco i18n pipeline for an app instance:
  - core/i18n: transloco-http.loader.ts, language.state.service.ts, language.interceptor.ts
  - global en.json / es.json (APP, DS namespaces)
  - tools/i18n-merge.js (consolidates per-page i18n/ into public/assets/i18n/)
  - package.json prebuild/prestart wiring (i18n:merge)

Idempotent, non-destructive. Validates the app is an Angular workspace first.

Usage:
    build.py --root <monorepo-root> --instance <kebab-name>

Exit 0 on success / 1 on an invalid condition of entry.
"""
import argparse, json, os, re, sys

CORE = "src/app/core/i18n"
GLOBAL_NS = {"APP": None, "DS": None}

LOADER = '''import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Translation, TranslocoLoader } from '@jsverse/transloco';

/**
 * Transloco HTTP loader — loads static i18n JSON from /assets/i18n/<lang>.json
 * (same pattern as AkuriMarket-platform apps).
 */
@Injectable({ providedIn: 'root' })
export class TranslocoHttpLoader implements TranslocoLoader {
  private readonly http = inject(HttpClient);

  getTranslation(lang: string, _options?: { scope?: string }) {
    const path = `/assets/i18n/${lang}.json`;
    return this.http.get<Translation>(path);
  }
}
'''

def valid_kebab(name):
    return bool(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name or ""))


def ensure(path, content):
    if os.path.exists(path):
        return False
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        f.write(content)
    return True


def main():
    ap = argparse.ArgumentParser(description="Deterministic builder")
    ap.add_argument("--root", required=True)
    ap.add_argument("--instance", required=True, help="the instance under the root (decided by the orchestrator — how-tos never assume an instance)")
    ap.add_argument("--app-root", required=True,
                help="relative path from the instance root to its app-shell where core/modules/shared and app.routes.ts live (e.g. 'src/app'); decided by the orchestrator, never defaulted")
    args = ap.parse_args()


    root = os.path.abspath(args.root)
    target = os.path.join(root, args.instance)
    app_root_path = os.path.join(target, args.app_root)
    src_root_path = os.path.join(target, os.path.dirname(args.app_root))

    if not os.path.isfile(os.path.join(target, "angular.json")):
        print("FAIL: workspace '%s' not bootstrapped (no angular.json)" % target)
        return 1
    if not valid_kebab(args.instance):
        print("FAIL: instance name '%s' is not kebab-case" % args.instance)
        return 1

    core = os.path.join(target, CORE)
    made = []

    if ensure(os.path.join(core, "transloco-http.loader.ts"), LOADER):
        made.append("core/i18n/transloco-http.loader.ts")
    if ensure(os.path.join(core, "language.interceptor.ts"), _interceptor()):
        made.append("core/i18n/language.interceptor.ts")
    if ensure(os.path.join(core, "language.state.service.ts"), _state_service()):
        made.append("core/i18n/language.state.service.ts")

    for lang in ("en", "es"):
        p = os.path.join(core, "%s.json" % lang)
        if ensure(p, _global_json(lang)):
            made.append("core/i18n/%s.json" % lang)

    tools = os.path.join(target, "tools")
    if ensure(os.path.join(tools, "i18n-merge.js"), _merge_js()):
        made.append("tools/i18n-merge.js")

    _wire_package(target, made)

    for m in made:
        print("made:", m)
    if not made:
        print("PASS: i18n pipeline already in place, nothing to do")
    return 0


def _interceptor():
    return '''import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { TranslocoService } from '@jsverse/transloco';

/** Adds the active lang to every HTTP request (same pattern as AkuriMarket-platform). */
export const languageInterceptor: HttpInterceptorFn = (req, next) => {
  const lang = inject(TranslocoService).getActiveLang();
  const modified = req.clone({
    headers: req.headers
      .set('Accept-Language', lang)
      .set('X-App-Language', lang),
  });
  return next(modified);
};
'''


def _state_service():
    return '''import { inject, Injectable, signal, PLATFORM_ID, effect } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslocoService } from '@jsverse/transloco';
import { LANGUAGE_SERVICE, type ILanguageService, type SupportedLang } from '../../shared/design/system';

export const SUPPORTED_LANGS: { code: SupportedLang; label: string; flag: string }[] = [
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
];

const DEFAULT_LANG: SupportedLang = 'en';
const LANG_KEY = 'ds_lang';

/** App-owned i18n state on Transloco; implements the DS ILanguageService. */
@Injectable({ providedIn: 'root' })
export class LanguageStateService implements ILanguageService {
  private readonly transloco = inject(TranslocoService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  readonly activeLang = signal<SupportedLang>(DEFAULT_LANG);

  constructor() {
    if (this.isBrowser) {
      try {
        const saved = localStorage.getItem(LANG_KEY);
        if (saved && SUPPORTED_LANGS.some(l => l.code === saved)) this.activeLang.set(saved as SupportedLang);
      } catch {}
      this.transloco.setActiveLang(this.activeLang());
    }
    this.transloco.langChanges$.subscribe(lang => {
      const typed = lang as SupportedLang;
      if (SUPPORTED_LANGS.some(l => l.code === typed) && typed !== this.activeLang()) this.activeLang.set(typed);
    });
    effect(() => {
      const lang = this.activeLang();
      this.transloco.setActiveLang(lang);
      try { localStorage.setItem(LANG_KEY, lang); } catch {}
    });
  }

  setLanguage(lang: SupportedLang): void {
    if (lang === this.activeLang()) return;
    this.activeLang.set(lang);
  }

  toggle(): void { this.setLanguage(this.activeLang() === 'en' ? 'es' : 'en'); }
}
'''


def _global_json(lang):
    if lang == "es":
        return json.dumps({
            "APP": {"LOADING": "Cargando...", "SAVING": "Guardando...", "ERROR": {"GENERIC": "Ocurrió un error. Inténtalo de nuevo."}},
            "DS": {"FAB": {"TITLE": "Herramientas de Diseño", "THEME": "Tema", "LANGUAGE": "Idioma"}},
        }, ensure_ascii=False, indent=2) + "\n"
    return json.dumps({
        "APP": {"LOADING": "Loading...", "SAVING": "Saving...", "ERROR": {"GENERIC": "An error occurred. Please try again."}},
        "DS": {"FAB": {"TITLE": "Design Tools", "THEME": "Theme", "LANGUAGE": "Language"}},
    }, indent=2) + "\n"


def _merge_js():
    # simplified static merge tool (same behavior as tools/i18n-merge.js)
    return '''#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { globSync } = require('glob');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src/app');
const OUT = path.join(ROOT, 'public/assets/i18n');
const LANGS = ['en', 'es'];

for (const lang of LANGS) {
  const files = globSync(path.join(SRC, '**', 'i18n', lang + '.json'), { nodir: true });
  if (!files.length) { console.log('  ⚠️  no ' + lang + '.json files, skipping'); continue; }
  const merged = {};
  const collisions = [];
  for (const f of files) {
    const content = JSON.parse(fs.readFileSync(f, 'utf8'));
    for (const k of Object.keys(content)) {
      if (k in merged) collisions.push('Key "' + k + '" already exists (from: ' + path.relative(SRC, f) + ')');
      merged[k] = content[k];
    }
  }
  if (collisions.length) {
    console.error(collisions.map(c => '  ❌ ' + c).join('\\n'));
    process.exit(1);
  }
  const sorted = Object.keys(merged).sort().reduce((acc, k) => (acc[k] = merged[k], acc), {});
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, lang + '.json'), JSON.stringify(sorted, null, 2) + '\\n', 'utf8');
  console.log('  ✅ ' + lang + '.json → ' + Object.keys(sorted).length + ' top-level keys');
}
console.log('i18n merge complete.');
'''


def _wire_package(target, made):
    pkg_path = os.path.join(target, "package.json")
    if not os.path.isfile(pkg_path):
        return
    with open(pkg_path) as f:
        pkg = json.load(f)
    scripts = pkg.setdefault("scripts", {})
    changed = False
    if "i18n:merge" not in scripts:
        scripts["i18n:merge"] = "node tools/i18n-merge.js"
        changed = True
    for hook in ("prebuild", "prestart"):
        if hook not in scripts:
            scripts[hook] = "node tools/i18n-merge.js"
            changed = True
    if changed:
        with open(pkg_path, "w") as f:
            json.dump(pkg, f, indent=2)
            f.write("\n")
        made.append("package.json: prebuild/prestart/i18n:merge wiring")


if __name__ == "__main__":
    sys.exit(main())
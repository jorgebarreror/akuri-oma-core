#!/usr/bin/env python3
"""align-legal-content-page.py — codemod: flat legal content page → OMA page anatomy.

For each legal page it writes: pages/<name>/<name>.page.ts + business/{models,data,contracts,state},
updates legal.routes.ts and removes the flat page. Tokens only (no `var(..., #hex)` fallbacks).
"""
import pathlib
import re

LEGAL = pathlib.Path(
    "/mnt/PROJECTS/AVATAR/INVESNETWORK/03-REPOS/invesnetwork-monorepo/invesnetwork-platform"
    "/projects/invesnetwork/src/app/modules/legal"
)

STYLES = """    :host { display: block; }
    .doc-header { margin-bottom: 2.5rem; }
    .doc-title { font-size: 2rem; font-weight: 700; line-height: 1.2; color: var(--ds-text-body); margin: 0 0 0.5rem 0; }
    .doc-subtitle { font-size: 1.1rem; font-weight: 400; color: var(--ds-text-muted); margin: 0 0 0.25rem 0; line-height: 1.5; }
    .doc-meta { font-size: 0.8rem; color: var(--ds-text-muted); margin: 0; opacity: 0.75; }
    .doc-section { margin-bottom: 2rem; }
    .doc-h2 { font-size: 1.4rem; font-weight: 700; color: var(--ds-text-body); margin: 2rem 0 0.75rem 0; line-height: 1.3; padding-bottom: 0.375rem; border-bottom: 1px solid var(--ds-border-card); }
    .doc-h3 { font-size: 1.1rem; font-weight: 600; color: var(--ds-text-body); margin: 1.5rem 0 0.5rem 0; line-height: 1.4; }
    .doc-p { font-size: 0.95rem; line-height: 1.7; color: var(--ds-text-body); margin: 0 0 0.75rem 0; }
    .doc-ul { margin: 0.5rem 0 1rem 0; padding-left: 1.5rem; list-style: disc; }
    .doc-ul li { font-size: 0.95rem; line-height: 1.7; color: var(--ds-text-body); margin-bottom: 0.375rem; }
    .doc-ul li strong, .doc-p strong { font-weight: 600; }
    .doc-section a { color: var(--ds-color-focus); text-decoration: underline; }
    .doc-section a:hover { opacity: 0.8; }
    .doc-table { width: 100%; border-collapse: collapse; margin: 1rem 0 1.5rem 0; font-family: var(--ds-font-sans); font-size: 0.875rem; }
    .doc-table th { background: var(--ds-bg-field); color: var(--ds-text-body); font-weight: 600; text-align: left; padding: 0.625rem 0.75rem; border-bottom: 2px solid var(--ds-border-card); }
    .doc-table td { padding: 0.5rem 0.75rem; border-bottom: 1px solid var(--ds-border-card); color: var(--ds-text-muted); vertical-align: top; line-height: 1.5; }
    .doc-table tr:last-child td { border-bottom: none; }
    .doc-table tr:hover td { background: var(--ds-bg-card); }
    @media (max-width: 640px) {
      .doc-title { font-size: 1.4rem; }
      .doc-subtitle { font-size: 0.95rem; }
      .doc-h2 { font-size: 1.15rem; }
      .doc-h3 { font-size: 0.95rem; }
      .doc-p { font-size: 0.875rem; }
      .doc-ul li { font-size: 0.875rem; }
      .doc-table { font-size: 0.8125rem; }
      .doc-table th, .doc-table td { padding: 0.375rem 0.5rem; }
    }
    .doc-table-wrapper { overflow-x: auto; -webkit-overflow-scrolling: touch; margin: 1rem 0 1.5rem 0; }
    .doc-table-wrapper .doc-table { margin: 0; }"""

PAGES = [
    ("privacy-policy", "PrivacyPolicyPage", "privacyPolicy", "Privacy Policy"),
    ("terms-and-conditions", "TermsAndConditionsPage", "termsAndConditions", "Terms & Conditions"),
    ("cookie-policy", "CookiePolicyPage", "cookiePolicy", "Cookie Policy"),
    ("data-deletion", "DataDeletionPage", "dataDeletion", "Data Deletion"),
]


def camel(name: str) -> str:
    return name.replace("-", " ").title().replace(" ", "")


def write(path: pathlib.Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text)
    print("  wrote", path.relative_to(LEGAL))


for name, cls, doc_id, title in PAGES:
    d = LEGAL / "pages" / name
    c = camel(name)  # e.g. PrivacyPolicy
    write(d / "business/models" / f"{name}.model.ts", """\
/** Model of a legal document shown by a page (typed). */

export interface LegalDocument {
  /** Stable document id (also the key used by the content source). */
  id: string;
  /** The rendered document HTML (locale-resolved). */
  html: string;
}
""")
    write(d / "business/data" / f"{name}.data.service.ts", f"""\
import {{ Injectable, inject }} from '@angular/core';
import {{ Observable, of }} from 'rxjs';
import {{ LegalContentService }} from '../../../../business/legal-content.service';
import {{ LegalDocument }} from '../models/{name}.model';

/**
 * {c}DataService — the page's ONLY data contact. Static local content (bundled per language),
 * so there is no backend and no mock switch: the source is local by definition.
 */
@Injectable()
export class {c}DataService {{
  private readonly content = inject(LegalContentService);

  load(): Observable<LegalDocument> {{
    return of({{ id: '{doc_id}', html: this.content.getContent('{doc_id}') }});
  }}
}}
""")
    write(d / "business/contracts" / f"{name}.state.contract.ts", f"""\
import {{ Signal }} from '@angular/core';
import {{ LegalDocument }} from '../models/{name}.model';

/** The SEAM (ports & adapters): the page view depends on THIS contract, not on the state service. */
export abstract class {c}StateContract {{
  abstract readonly content: Signal<LegalDocument | null>;
  abstract readonly isLoading: Signal<boolean>;
  abstract reload(): void;
}}
""")
    write(d / "business/state" / f"{name}.state.service.ts", f"""\
import {{ Injectable, inject, signal }} from '@angular/core';
import {{ TranslocoService }} from '@jsverse/transloco';
import {{ finalize }} from 'rxjs';
import {{ LegalDocument }} from '../models/{name}.model';
import {{ {c}DataService }} from '../data/{name}.data.service';
import {{ {c}StateContract }} from '../contracts/{name}.state.contract';

/**
 * {c}StateService — the page state (single owner). M1 OPEN loads the document; a language change
 * re-loads it (the source is locale-aware).
 */
@Injectable()
export class {c}StateService extends {c}StateContract {{
  private readonly data = inject({c}DataService);
  private readonly transloco = inject(TranslocoService);

  private readonly _content = signal<LegalDocument | null>(null);
  private readonly _isLoading = signal(true);

  readonly content = this._content.asReadonly();
  readonly isLoading = this._isLoading.asReadonly();

  constructor() {{
    super();
    this.reload();
    this.transloco.langChanges$.subscribe(() => this.reload());
  }}

  reload(): void {{
    this._isLoading.set(true);
    this.data.load().pipe(finalize(() => this._isLoading.set(false))).subscribe((document) => this._content.set(document));
  }}
}}
""")
    write(d / f"{name}.page.ts", f"""\
import {{ ChangeDetectionStrategy, Component, ViewEncapsulation, computed, inject }} from '@angular/core';
import {{ DomSanitizer, SafeHtml }} from '@angular/platform-browser';
import {{ DsContainerComponent }} from '../../../../shared/design/components/layout';
import {{ ThemeService }} from '../../../../shared/design/system';
import {{ {c}DataService }} from './business/data/{name}.data.service';
import {{ {c}StateService }} from './business/state/{name}.state.service';
import {{ {c}StateContract }} from './business/contracts/{name}.state.contract';

/**
 * @akuri-page
 * page:      {name}
 * route:     /legal/legal/{name}
 * view:      VL1 — single file (no sections)
 * function:  FL1 — read (a static, locale-aware local document)
 * spine:     page → area(body)
 * logic:     pages/{name}/business (contract · state · data · models)
 * lifecycle: OPEN primary load · reload on language change
 *
 * The orchestrator is the composition root: it consumes the state CONTRACT and renders the
 * document. Static, local content — no backend, no mock switch.
 */
@Component({{
  selector: 'legal-{name}',
  standalone: true,
  imports: [DsContainerComponent],
  encapsulation: ViewEncapsulation.None,
  providers: [
    {c}DataService,
    {c}StateService,
    {{ provide: {c}StateContract, useExisting: {c}StateService }},
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ds-container kind="page" page="{name}">
      <ds-container kind="area" name="body">
        <div [innerHTML]="html()"></div>
      </ds-container>
    </ds-container>
  `,
  styles: [`{STYLES}`],
}})
export class {cls} {{
  readonly state = inject({c}StateContract);
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly html = computed<SafeHtml>(() =>
    this.sanitizer.bypassSecurityTrustHtml(this.state.content()?.html ?? ''),
  );

  constructor() {{
    inject(ThemeService).pageMetadata.set({{
      page: '{name}',
      route: '/legal/legal/{name}',
      ui: {{ containers: ['page', 'area'], rows: [], sections: [], fields: [] }},
      logic: {{ dataModels: ['LegalDocument'], services: ['{c}StateService', '{c}DataService'], components: [] }},
      seo: {{ title: '{title}', description: '{title}.', canonical: '/legal/legal/{name}', robots: 'index,follow', openGraph: {{}} }},
      ai: {{
        summary: '{title} page: renders the locale-aware local legal document.',
        entities: ['LegalDocument'],
        capabilities: ['read the {name} document'],
        actions: ['reload on language change'],
        sources: ['business/data (static local)'],
      }},
      lifecycle: {{ load: 'primary', onExit: 'teardown' }},
    }});
  }}
}}
""")

# routes: point each flat page to the new folder
routes = LEGAL / "legal.routes.ts"
t = routes.read_text()
for name, _cls, _doc, _title in PAGES:
    t = t.replace(f"import('./pages/{name}.page')", f"import('./pages/{name}/{name}.page')")
routes.write_text(t)
print("routes updated")

# remove the old flat pages
for name, _cls, _doc, _title in PAGES:
    old = LEGAL / "pages" / f"{name}.page.ts"
    if old.exists():
        old.unlink()
        print("  removed", old.relative_to(LEGAL))

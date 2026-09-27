#!/usr/bin/env ts-node
/**
 * Builder: build-layout (local how-to-create-layout)
 * en: Deterministic builder. Scaffolds a GLOBAL layout under <layoutsDir>/<name>/ that the
 *     page audit treats with kind=layout: the layout owns <router-outlet> (the ONE artifact
 *     allowed to render it), embeds the canonical ds-container(role=page)→(role=body) chain,
 *     and keeps a complete header (left=title + right=actions) when present. Layouts live in
 *     shared/layouts/<layout>/ and are referenced from app.routes.ts as
 *     { path: '', component: <Layout>, loadChildren: () => ... }.
 * es: Builder determinista. Scaffolding de un layout global canónico.
 * USAGE: ts-node build-layout.ts --layouts-dir <abs> --layout <name> [--action create|audit|fix]
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as path from 'path';
import {
  applyArtifact, applyDir, arg, finish, jdoc, kebabToPascal, toolAction,
} from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const layoutsDir = arg(process.argv.slice(2), 'layouts-dir');
const layoutName = arg(process.argv.slice(2), 'layout');

if (!layoutsDir || !layoutName) {
  console.error('USAGE: build-layout.ts --layouts-dir <abs> --layout <name> [--action create|audit|fix]');
  process.exit(1);
}

const layoutDir = path.join(layoutsDir, layoutName);
const stem = kebabToPascal(layoutName);

let ok = true;
ok = applyDir(action, layoutDir) && ok;

// orchestrator — the ONLY artifact allowed to render <router-outlet>
const layoutTpl = [
  `  <ds-container role="page">`,
  `    <ds-container role="body">`,
  `      <ds-header>`,
  `        <ds-page-title>${stem}</ds-page-title>`,
  `        <ds-button-icon icon="lucide"></ds-button-icon>`,
  `      </ds-header>`,
  `      <router-outlet></router-outlet>`,
  `    </ds-container>`,
  `  </ds-container>`,
].join('\n');
const layoutContent = [
  jdoc([
    'Layout: ' + layoutName + '.layout.ts',
    'en: Global layout SELF-CONTAINED (inline template, no .layout.html). Renders',
    '    <router-outlet> (oficio único del layout); the page auditor therefore',
    '    audits this folder with kind=layout.',
    'es: Layout global autocontenido. Es el único que renderiza <router-outlet>.',
  ]),
  `import { ChangeDetectionStrategy, Component } from '@angular/core';`,
  ``,
  `@Component({`,
  `  standalone: true,`,
  `  selector: 'app-${layoutName}',`,
  `  host: { class: 'flex flex-col h-full w-full' },`,
  `  changeDetection: ChangeDetectionStrategy.OnPush,`,
  `  template: \``,
  layoutTpl,
  `\`,`,
  `})`,
  `export class ${stem}Layout {}`,
  ``,
].join('\n');
ok = applyArtifact(action, path.join(layoutDir, `${layoutName}.layout.ts`), layoutContent) && ok;

// No .layout.html: the template is INLINE above.
console.log(`\nLayout global '${layoutName}' scaffolded under ${layoutDir} (self-contained, inline template) — referencia desde app.routes.ts como component + loadChildren.`);
finish(ok);
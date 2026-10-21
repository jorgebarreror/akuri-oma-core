#!/usr/bin/env ts-node
/**
 * Tool: check-input — FASE 1.0 (HARD ENTRY).
 * Protocol (4 phases):
 *   FASE 1 ANALYZE  — the HTML/CSS/JS page + module + design system anchors are required.
 *   FASE 2 CONVERT  — build the Akuri-OMA page with proposed models + mock data.
 *   FASE 3 ADJUST   — manual design fixes (tools run audit-only from here on).
 *   FASE 4 LOGIC    — real data: wire the api-sdk, so --api-sdk is only required there.
 * The page name is a kebab slug and the module owns <module>.routes.ts.
 * USAGE: ts-node check-input.ts --html <path> --module-root <abs> --design-system <abs>
 *          --page <kebab> [--api-sdk <abs>]
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
import * as fs from 'fs';
import * as path from 'path';
import { Reporter, arg } from '../lib/common';

const argv = process.argv.slice(2);
const html = arg(argv, 'html');
const moduleRoot = arg(argv, 'module-root');
const designSystem = arg(argv, 'design-system');
const apiSdk = arg(argv, 'api-sdk');
const page = arg(argv, 'page');

if (!html || !moduleRoot || !designSystem || !page) {
  console.error('USAGE: ts-node check-input.ts --html <path> --module-root <abs> --design-system <abs> --page <kebab> [--api-sdk <abs>]');
  process.exit(2);
}

const rep = new Reporter('check-input', page, 'ingest');
const exists = (p: string) => fs.existsSync(p);

if (!exists(html)) rep.fail(`Entrada HTML inexistente: ${html}`);
else if (fs.statSync(html).isDirectory()) {
  const anyHtml = fs.readdirSync(html).some(f => /\.html?$/i.test(f));
  rep[anyHtml ? 'pass' : 'fail'](anyHtml ? 'Entrada es carpeta con HTML.' : 'Carpeta de entrada sin .html.', html);
} else rep.pass('Entrada HTML presente.');

if (!exists(moduleRoot)) rep.fail(`module-root inexistente: ${moduleRoot}`);
else {
  const base = path.basename(moduleRoot);
  const routes = path.join(moduleRoot, `${base}.routes.ts`);
  if (exists(routes)) rep.pass(`Módulo destino '${base}' con ${base}.routes.ts.`);
  else rep.warn(`Módulo '${base}' sin ${base}.routes.ts (el builder lo creará).`, moduleRoot);
}

if (!exists(designSystem)) rep.fail(`design-system inexistente: ${designSystem}`);
else {
  const hasComponents = exists(path.join(designSystem, 'design', 'components')) || exists(path.join(designSystem, 'components'));
  rep[hasComponents ? 'pass' : 'warn'](hasComponents ? 'Design system con components/.' : 'design-system sin components/ detectable.', designSystem);
}

if (!apiSdk) rep.warn('api-sdk no declarado: sólo lo exige FASE 4 (lógica / data real).');
else if (!exists(apiSdk)) rep.fail(`api-sdk inexistente: ${apiSdk}`);
else rep.pass('api-sdk presente (ancla de FASE 4).');

if (!/^[a-z][a-z0-9-]*$/.test(page)) rep.fail(`page '${page}' no es kebab-case (a-z0-9-).`);
else rep.pass(`page '${page}' es kebab válido.`);

process.exit(rep.failed ? 1 : 0);

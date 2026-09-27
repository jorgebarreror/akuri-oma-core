#!/usr/bin/env ts-node
/**
 * Builder: analyze-html — STEP 02 (ANALYZE + PROPOSAL).
 * en: Deterministically analyzes the input HTML/CSS/JS and writes the integration plan +
 *     human proposal under <pageRoot>/docs/proposal/. No page code is generated here.
 * es: Analiza la entrada y escribe el plan de integración + propuesta.
 * USAGE: ts-node analyze-html.ts --html <path> --module-root <abs> --design-system <abs>
 *          --api-sdk <abs> --page <kebab> [--layout=main-layout] [--route=...]
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as path from 'path';
import { applyArtifact, arg, finish, json } from '../../../lib/tsgen';
import { buildPlan, renderProposal } from '../../../lib/analyze';

const argv = process.argv.slice(2);
const html = arg(argv, 'html');
const moduleRoot = arg(argv, 'module-root');
const designSystem = arg(argv, 'design-system');
const apiSdk = arg(argv, 'api-sdk');
const page = arg(argv, 'page');
const layout = arg(argv, 'layout') || 'main-layout';
const route = arg(argv, 'route');

if (!html || !moduleRoot || !designSystem || !apiSdk || !page) {
  console.error('USAGE: analyze-html.ts --html <path> --module-root <abs> --design-system <abs> --api-sdk <abs> --page <kebab> [--layout=main-layout] [--route=...]');
  process.exit(1);
}

const pageDir = path.join(moduleRoot, 'pages', page);
const plan = buildPlan({ inputPath: html, moduleRoot, designSystem, apiSdk, page, layout, route });

let ok = true;
ok = applyArtifact('create', path.join(pageDir, 'docs', 'proposal', 'integration.plan.json'), json(plan)) && ok;
ok = applyArtifact('create', path.join(pageDir, 'docs', 'proposal', 'proposal.md'), renderProposal(plan)) && ok;

console.log(`\nPlan: ${plan.sections.length} sección(es), ${plan.models.length} modelo(s), ${plan.warnings.length} aviso(s).`);
for (const w of plan.warnings) console.log(`WARN: ${w}`);
finish(ok);

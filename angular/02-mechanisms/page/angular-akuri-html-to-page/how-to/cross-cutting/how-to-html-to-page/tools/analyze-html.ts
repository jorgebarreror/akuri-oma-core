#!/usr/bin/env ts-node
/**
 * Builder: analyze-html — FASE 1 (ANALYZE + PROPOSAL).
 * en: Deterministically analyzes the input HTML/CSS/JS and writes the integration plan +
 *     human proposal under <pageRoot>/docs/proposal/. No page code is generated here.
 *     Records the 4-phase protocol in the plan; --protocol picks the entry route.
 * es: Analiza la entrada y escribe el plan de integración + propuesta (FASE 1 del protocolo
 *     de 4 fases; --protocol elige la ruta de entrada).
 * USAGE: ts-node analyze-html.ts --html <path> --module-root <abs> --design-system <abs>
 *          --page <kebab> [--api-sdk <abs>] [--layout=main-layout] [--route=...]
 *          [--protocol=design-first|business-logic-first|existing-page]
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as path from 'path';
import { applyArtifact, arg, finish, json } from '../../../lib/tsgen';
import { buildPlan, renderProposal } from '../../../lib/analyze';
import { PROTOCOL_PHASES, ProtocolRoute } from '../../../../tools/lib/common';

const argv = process.argv.slice(2);
const html = arg(argv, 'html');
const moduleRoot = arg(argv, 'module-root');
const designSystem = arg(argv, 'design-system');
const apiSdk = arg(argv, 'api-sdk');
const page = arg(argv, 'page');
const layout = arg(argv, 'layout') || 'main-layout';
const route = arg(argv, 'route');
const protocolArg = (arg(argv, 'protocol') || 'design-first') as ProtocolRoute;

if (!html || !moduleRoot || !designSystem || !page) {
  console.error('USAGE: analyze-html.ts --html <path> --module-root <abs> --design-system <abs> --page <kebab> [--api-sdk <abs>] [--layout=main-layout] [--route=...] [--protocol=design-first|business-logic-first|existing-page]');
  process.exit(1);
}
if (!(Object.keys(PROTOCOL_PHASES) as string[]).includes(protocolArg)) {
  console.error(`ERROR: --protocol inválido '${protocolArg}' (${Object.keys(PROTOCOL_PHASES).join('|')}).`);
  process.exit(1);
}

const pageDir = path.join(moduleRoot, 'pages', page);
const plan = buildPlan({ inputPath: html, moduleRoot, designSystem, apiSdk, page, layout, route, protocol: protocolArg });

let ok = true;
// Derived deliverable: always refresh (fix) so re-analysis is never silently skipped.
ok = applyArtifact('fix', path.join(pageDir, 'docs', 'proposal', 'integration.plan.json'), json(plan)) && ok;
ok = applyArtifact('fix', path.join(pageDir, 'docs', 'proposal', 'proposal.md'), renderProposal(plan)) && ok;

console.log(`\nProtocolo: ${plan.protocol.route} · fase ${plan.protocol.phase}/${plan.protocol.phases.length} (${plan.protocol.phases[plan.protocol.phase - 1]})`);
console.log(`Plan: ${plan.sections.length} sección(es), ${plan.models.length} modelo(s), ${plan.warnings.length} aviso(s).`);
for (const w of plan.warnings) console.log(`WARN: ${w}`);
finish(ok);

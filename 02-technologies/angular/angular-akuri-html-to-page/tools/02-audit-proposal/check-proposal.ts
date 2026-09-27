#!/usr/bin/env ts-node
/**
 * Tool: check-proposal — rule proposal (DOMAIN: proposal).
 * "The integration plan (docs/proposal/integration.plan.json) is the CONTRACT between the
 *  HTML analysis and the generated page. Every section maps to design-system components
 *  (all in the ds.contract catalogue), the data origin is declared, sections with items
 *  own a model, and i18n is extracted."
 * USAGE: ts-node check-proposal.ts <pageRoot>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
import * as path from 'path';
import { Reporter, loadDsContract, readPlan, usage } from '../lib/common';

const arg = process.argv[2];
if (!arg) usage('check-proposal');
const pageRoot = path.resolve(arg);
const rep = new Reporter('check-proposal', path.basename(pageRoot), 'proposal');

const plan = readPlan(pageRoot);
if (!plan) {
  rep.fail('docs/proposal/integration.plan.json ausente o inválido. Ejecutar analyze-html primero.');
  process.exit(1);
}

const ds = loadDsContract(path.resolve(__dirname, '..', '..'));
const catalogue: string[] = ds.components.componentCatalogue;

if (!plan.sections || plan.sections.length === 0) rep.fail('El plan no declara secciones.');
else rep.pass(`${plan.sections.length} sección(es) declaradas.`);

const modelNames = (plan.models ?? []).map(m => m.name);
for (const s of plan.sections ?? []) {
  if (!/^[a-z][a-z0-9-]*$/.test(s.id)) rep.fail(`Sección '${s.id}' no es kebab-case.`);
  if (!s.dsComponents || s.dsComponents.length === 0) rep.fail(`Sección '${s.id}' sin componentes DS.`);
  for (const c of s.dsComponents ?? []) {
    if (!catalogue.includes(c)) rep.fail(`Sección '${s.id}' usa componente fuera del catálogo DS: ${c}.`);
  }
  if (s.items && s.items.length > 0 && !s.dataModel) {
    rep.fail(`Sección '${s.id}' tiene items pero no declara dataModel.`);
  } else if (s.items && s.items.length > 0) rep.pass(`Sección '${s.id}' → dataModel '${s.dataModel}'.`);
}
for (const m of plan.models ?? []) {
  if (!m.fields || m.fields.length === 0) rep.fail(`Modelo '${m.name}' sin campos.`);
  else if (!modelNames.includes(m.name)) rep.fail(`Modelo '${m.name}' inconsistente.`);
}

if (plan.page.dataOrigin !== 'mock' && plan.page.dataOrigin !== 'api-sdk') {
  rep.fail(`dataOrigin '${plan.page.dataOrigin}' inválido (mock|api-sdk).`);
} else rep.pass(`Origen de data declarado: ${plan.page.dataOrigin}.`);

if (!plan.page.route) rep.fail('page.route ausente (necesario para pageMetadata).');
else rep.pass(`route = ${plan.page.route}.`);
if (!plan.page.layout) rep.fail('page.layout ausente.');
else rep.pass(`layout = ${plan.page.layout}.`);

const i18nKeys = Object.keys(plan.i18n?.es ?? {}).length;
if (i18nKeys === 0) rep.warn('El plan no extrajo claves i18n.');
else rep.pass(`${i18nKeys} clave(s) i18n extraídas.`);

process.exit(rep.failed ? 1 : 0);

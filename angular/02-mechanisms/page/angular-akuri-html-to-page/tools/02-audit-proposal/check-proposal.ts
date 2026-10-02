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
import { loadDsContract, PROTOCOL_PHASES, readPlan, Reporter, usage } from '../lib/common';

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

// Plan v2 (>=2) requires the two layers; legacy v1 plans only warn (regenerate).
const v2 = parseInt(String(plan.version ?? '1').split('.')[0], 10) >= 2;
if (!v2) rep.warn('Plan legacy (v1) sin capas; regenerar con analyze-html (plan v2).');

if (!plan.sections || plan.sections.length === 0) rep.fail('El plan no declara secciones.');
else rep.pass(`${plan.sections.length} sección(es) declaradas.`);

const modelNames = (plan.models ?? []).map(m => m.name);
for (const s of plan.sections ?? []) {
  if (!/^[a-z][a-z0-9-]*$/.test(s.id)) rep.fail(`Sección '${s.id}' no es kebab-case.`);
  // two-layer contract (v2): every block declares its layer (layout shell vs page body)
  if (v2 && s.layer !== 'layout' && s.layer !== 'page') rep.fail(`Sección '${s.id}' sin capa (layer: layout|page).`);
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

const st = plan.structure;
if (v2) {
  if (!st || !Array.isArray(st.layout) || !Array.isArray(st.page)) {
    rep.fail('El plan no declara structure{layout,page} (las dos capas).');
  } else if (st.page.length === 0) {
    rep.warn('Sin secciones de PAGE (solo shell).');
  } else {
    rep.pass(`Estructura: ${st.layout.length} area(s) de LAYOUT + ${st.page.length} seccion(es) de PAGE.`);
  }
}

if (!plan.page.route) rep.fail('page.route ausente (necesario para pageMetadata).');
else rep.pass(`route = ${plan.page.route}.`);
if (!plan.page.layout) rep.fail('page.layout ausente.');
else rep.pass(`layout = ${plan.page.layout}.`);

const i18nKeys = Object.keys(plan.i18n?.es ?? {}).length;
if (i18nKeys === 0) rep.warn('El plan no extrajo claves i18n.');
else rep.pass(`${i18nKeys} clave(s) i18n extraídas.`);

// 4-phase protocol: the plan declares its entry route (phases 1-2) and its phase; phases
// 3 (manual design) and 4 (wire real data) are shared by both routes.
const proto = (plan as { protocol?: { route?: string; phase?: number; phases?: string[] } }).protocol;
if (!proto) {
  rep.warn('Plan sin protocol; regenerar con analyze-html (añade route/phase/phases).');
} else if (!Object.keys(PROTOCOL_PHASES).includes(proto.route ?? '')) {
  rep.fail(`protocol.route '${proto.route}' inválido (design-first|business-logic-first).`);
} else if (JSON.stringify(proto.phases) !== JSON.stringify(PROTOCOL_PHASES[proto.route])) {
  rep.fail(`protocol.phases no coincide con la ruta '${proto.route}'.`);
} else if (!Number.isInteger(proto.phase) || proto.phase < 1 || proto.phase > proto.phases.length) {
  rep.fail(`protocol.phase '${proto.phase}' fuera de rango (1..${proto.phases.length}).`);
} else {
  rep.pass(`Protocolo: ${proto.route} · fase ${proto.phase}/${proto.phases.length} (${proto.phases[proto.phase - 1]}).`);
}

process.exit(rep.failed ? 1 : 0);

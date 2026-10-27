#!/usr/bin/env ts-node
/**
 * Tool: check-layout-contract — rule layout-contract (DOMAIN: design — ÁREA B)
 * Reads ds.contract.json. "At least one AREA ds-container present (the area is the level
 *  that owns the page blueprint: header/footer/aside/body). If a header exists it must be
 *  COMPLETE (left=title + right=actions)."
 * USAGE: ts-node check-layout-contract.ts <pageRoot>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
import * as path from 'path';
import { Reporter, loadPage, loadDsContract, collectTemplates, usage } from '../lib/common';

const arg = process.argv[2];
if (!arg) usage('check-layout-contract');
const pf = loadPage(arg);
const rep = new Reporter('check-layout-contract', pf.name, 'design');
const ds = loadDsContract(pf.root);
const areaReq = ds.layoutContract.areaContainerRequired;
const headerRule = ds.layoutContract.headerIfPresentMustHave;

const templates = collectTemplates(pf);

// area container required
const attrKey = areaReq[1].split('=')[0];                      // "role"
const attrValue = areaReq[1].split('=')[1].replace(/['"]/g, ''); // "area"
const areaPattern = areaReq[0] && attrKey && attrValue
  ? new RegExp(`<${areaReq[0]}[^>]*${attrKey}=['"]${attrValue}['"]`)
  : new RegExp(areaReq[0]);
if (areaPattern.test(templates)) rep.pass(`${areaReq.join(' ')} presente (el área posee el blueprint de la página).`);
else rep.fail('No hay area container — el contenedor de ÁREA es OBLIGATORIO (REQUIRE AREA CONTAINER).');

// header if present
if (/<ds-header\b|<header\b/.test(templates)) {
  const headerBlock = templates.split('\n').filter(l => /ds-header|<header/.test(l)).join('\n');
  const leftOk = headerRule.left.some(t => templates.includes(t));
  const rightOk = headerRule.right.some(t => templates.includes(t));
  if (leftOk && rightOk) rep.pass('Header COMPLETO (left=título + right=acciones).');
  else rep.warn(`Header incompleto: left=${leftOk}, right=${rightOk} (HEADER MUST HAVE LEFT+RIGHT).`);
} else {
  rep.pass('Sin header — regla header-if-present no aplica.');
}

process.exit(rep.failed ? 1 : 0);
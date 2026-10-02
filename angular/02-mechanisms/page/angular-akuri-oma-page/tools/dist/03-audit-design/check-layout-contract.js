#!/usr/bin/env ts-node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("../lib/common");
const arg = process.argv[2];
if (!arg)
    (0, common_1.usage)('check-layout-contract');
const pf = (0, common_1.loadPage)(arg);
const rep = new common_1.Reporter('check-layout-contract', pf.name, 'design');
const ds = (0, common_1.loadDsContract)(pf.root);
const areaReq = ds.layoutContract.areaContainerRequired;
const headerRule = ds.layoutContract.headerIfPresentMustHave;
const templates = (0, common_1.collectTemplates)(pf);
// area container required
const attrKey = areaReq[1].split('=')[0]; // "role"
const attrValue = areaReq[1].split('=')[1].replace(/['"]/g, ''); // "area"
const areaPattern = areaReq[0] && attrKey && attrValue
    ? new RegExp(`<${areaReq[0]}[^>]*${attrKey}=['"]${attrValue}['"]`)
    : new RegExp(areaReq[0]);
if (areaPattern.test(templates))
    rep.pass(`${areaReq.join(' ')} presente (el área posee el blueprint de la página).`);
else
    rep.fail('No hay area container — el contenedor de ÁREA es OBLIGATORIO (REQUIRE AREA CONTAINER).');
// header if present
if (/<ds-header\b|<header\b/.test(templates)) {
    const headerBlock = templates.split('\n').filter(l => /ds-header|<header/.test(l)).join('\n');
    const leftOk = headerRule.left.some(t => templates.includes(t));
    const rightOk = headerRule.right.some(t => templates.includes(t));
    if (leftOk && rightOk)
        rep.pass('Header COMPLETO (left=título + right=acciones).');
    else
        rep.warn(`Header incompleto: left=${leftOk}, right=${rightOk} (HEADER MUST HAVE LEFT+RIGHT).`);
}
else {
    rep.pass('Sin header — regla header-if-present no aplica.');
}
process.exit(rep.failed ? 1 : 0);

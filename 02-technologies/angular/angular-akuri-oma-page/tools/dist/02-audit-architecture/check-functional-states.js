#!/usr/bin/env ts-node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Tool: check-functional-states — rule functional-states (DOMAIN: structure — ÁREA A)
 * FU-P: loading indicator, error signal (`error: => set(...)`), empty/offline, controlled
 * navigation. FU-S (form): per-field validation + submit disabled while loading/offline.
 * USAGE: ts-node check-functional-states.ts <pageRoot>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
const common_1 = require("../lib/common");
const arg = process.argv[2];
if (!arg)
    (0, common_1.usage)('check-functional-states');
const pf = (0, common_1.loadPage)(arg);
const rep = new common_1.Reporter('check-functional-states', pf.name, 'structure');
const all = [(pf.page?.content ?? ''), ...pf.business.map(b => b.content), ...pf.sections.map(s => s.content)].join('\n');
// FU-P
if (/loading/.test(all) || /isLoading/.test(all))
    rep.pass('Indicador de loading presente (FU-P).');
else
    rep.warn('Sin indicador de loading (FU-P).');
if (/error\s*:\s*=>?\s*set\(/.test(all) || /error\s*\.\s*set\s*\(/.test(all))
    rep.pass('Señal de error reactiva presente (FU-P).');
else
    rep.warn('Sin señal de error del tipo `error: => set(...)` (FU-P).');
if (/empty|offline/.test(all))
    rep.pass('Estados empty/offline contemplados.');
else
    rep.info('No se detectan referencias a estados empty/offline (advisory).');
if (/router\.navigate|router\.navigateByUrl|canActivate/.test(all))
    rep.pass('Navegación controlada presente.');
else
    rep.info('Sin navegación controlada explícita (advisory).');
// FU-S
const hasForm = /FormGroup|ReactiveFormsModule|FormBuilder/.test(all);
if (hasForm) {
    rep.pass('Página con formulario — auditando FU-S.');
    if (/(validators?|Validators\.)/.test(all))
        rep.pass('Validación por campo presente (FU-S).');
    else
        rep.warn('Formulario sin validators (FU-S).');
    if (/disabled\s*:\s*(true|loading)|\[disabled\]/.test(all) || /disable\(\)/.test(all))
        rep.pass('Submit deshabilitado durante loading/offline.');
    else
        rep.warn('Submit no se deshabilita durante loading/offline (FU-S).');
}
else {
    rep.info('Sin formulario — FU-S no aplica.');
}
process.exit(rep.failed ? 1 : 0);

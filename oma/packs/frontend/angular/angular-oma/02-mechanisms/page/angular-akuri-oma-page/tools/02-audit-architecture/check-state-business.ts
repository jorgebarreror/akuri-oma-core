#!/usr/bin/env ts-node
/**
 * Tool: check-state-business — rule state-business (DOMAIN: structure — ÁREA A)
 * "business/state/<page>.state.service.ts exists; business/data/<page>.data.service.ts exists
 *  (api-sdk, no raw HttpClient); mock is INTERNAL (effect()+isMockData()+untracked()), no
 *  MockStateService, no useClass; state exposes reactive signals (isLoading/error/data)."
 * USAGE: ts-node check-state-business.ts <pageRoot>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
import * as path from 'path';
import { Reporter, loadPage, usage } from '../lib/common';

const arg = process.argv[2];
if (!arg) usage('check-state-business');
const pf = loadPage(arg);
const rep = new Reporter('check-state-business', pf.name, 'structure');
const stem = pf.name;

const state = pf.business.find(b => /state\.service\.ts$/.test(b.rel));
const data = pf.business.find(b => /data\.service\.ts$/.test(b.rel));

if (!state) {
  rep.fail('business/state/<page>.state.service.ts ausente.');
} else {
  rep.pass(`State service: ${path.basename(state.rel)}`);
  if (!/isLoading/.test(state.content) && !/\bisLoading\b/.test(state.content)) rep.warn('State sin señal isLoading.');
  if (!/error/.test(state.content)) rep.warn('State sin señal de error.');
  if (!/data\b/.test(state.content) && !/isData\b/.test(state.content)) rep.warn('State sin señal de data.');
  if (/MockStateService/.test(state.content) || /useClass\s*:/.test(state.content)) {
    rep.fail('MockStateService o useClass detectado en state (mock externo deprecado).', state.rel);
  } else rep.pass('Sin mock externo (useClass/MockStateService).');
}

if (!data) {
  rep.warn('business/data/<page>.data.service.ts ausente (puede faltar conexión de backend).');
} else {
  rep.pass(`Data service: ${path.basename(data.rel)}`);
  if (/HttpClient/.test(data.content) && !/api\s*-\s*sdk|apiSdk|Repository/.test(data.content)) {
    rep.warn('Data service usa raw HttpClient en vez de api-sdk. Esperado: api-sdk.', data.rel);
  } else rep.pass('Acceso por respository/api-sdk (no raw HttpClient).');
  const anys = (data.content.match(/\bany\b/g) || []).length;
  if (anys > 0) rep.warn(`${anys} uso(s) de 'any' en el data service (esperado request/response tipados).`, data.rel);
  else rep.pass('Request/response tipados (sin any).');
}

process.exit(rep.failed ? 1 : 0);
#!/usr/bin/env ts-node
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Tool: check-state-business — rule state-business (DOMAIN: structure — ÁREA A)
 * "business/state/<page>.state.service.ts exists; business/data/<page>.data.service.ts exists
 *  (api-sdk, no raw HttpClient); mock is INTERNAL (effect()+isMockData()+untracked()), no
 *  MockStateService, no useClass; state exposes reactive signals (isLoading/error/data)."
 * USAGE: ts-node check-state-business.ts <pageRoot>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
const path = __importStar(require("path"));
const common_1 = require("../lib/common");
const arg = process.argv[2];
if (!arg)
    (0, common_1.usage)('check-state-business');
const pf = (0, common_1.loadPage)(arg);
const rep = new common_1.Reporter('check-state-business', pf.name, 'structure');
const stem = pf.name;
const state = pf.business.find(b => /state\.service\.ts$/.test(b.rel));
const data = pf.business.find(b => /data\.service\.ts$/.test(b.rel));
if (!state) {
    rep.fail('business/state/<page>.state.service.ts ausente.');
}
else {
    rep.pass(`State service: ${path.basename(state.rel)}`);
    if (!/isLoading/.test(state.content) && !/\bisLoading\b/.test(state.content))
        rep.warn('State sin señal isLoading.');
    if (!/error/.test(state.content))
        rep.warn('State sin señal de error.');
    if (!/data\b/.test(state.content) && !/isData\b/.test(state.content))
        rep.warn('State sin señal de data.');
    if (/MockStateService/.test(state.content) || /useClass\s*:/.test(state.content)) {
        rep.fail('MockStateService o useClass detectado en state (mock externo deprecado).', state.rel);
    }
    else
        rep.pass('Sin mock externo (useClass/MockStateService).');
}
if (!data) {
    rep.warn('business/data/<page>.data.service.ts ausente (puede faltar conexión de backend).');
}
else {
    rep.pass(`Data service: ${path.basename(data.rel)}`);
    if (/HttpClient/.test(data.content) && !/api\s*-\s*sdk|apiSdk|Repository/.test(data.content)) {
        rep.warn('Data service usa raw HttpClient en vez de api-sdk. Esperado: api-sdk.', data.rel);
    }
    else
        rep.pass('Acceso por respository/api-sdk (no raw HttpClient).');
    const anys = (data.content.match(/\bany\b/g) || []).length;
    if (anys > 0)
        rep.warn(`${anys} uso(s) de 'any' en el data service (esperado request/response tipados).`, data.rel);
    else
        rep.pass('Request/response tipados (sin any).');
}
process.exit(rep.failed ? 1 : 0);

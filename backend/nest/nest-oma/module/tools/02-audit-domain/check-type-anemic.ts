#!/usr/bin/env ts-node
/**
 * Tool: check-type-anemic
 * en: Verifies a domain type/contract is FLAT and ANEMIC (rule domain-pure): interfaces with
 *     public fields only — no private _field + getter, no clone/create/lifecycle methods.
 * es: Verifica que un tipo/contrato de dominio es PLANO y ANÉMICO (regla domain-pure): interfaces
 *     solo con campos públicos — sin _field privado + getter, sin clone/create/lifecycle.
 * USAGE: ts-node check-type-anemic.ts <type-file>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-type-anemic.ts <type-file>'); process.exit(2); }

const c = fs.readFileSync(file, 'utf8');
const fail = (msg: string) => { console.log(`FAIL: ${msg}`); process.exit(1); };

if (/private\s+\w|protected\s+\w/.test(c)) fail('contract has private/protected members — contracts are anemic.');
if (/get\s+\w+\(\)/.test(c)) fail('contract exposes getters — behaviour belongs to the entity.');
if (/\bclone\s*\(|\bcreate\s*\(|\bupdate\s*\(/.test(c) && /(interface|type)/.test(c)) fail('contract defines lifecycle methods (clone/create/update) — entities own behaviour.');
if (/new\s+\w+\s*\(/.test(c)) fail('contract constructs objects — must be a pure data shape.');

console.log('PASS: type is flat and anemic (domain-pure).');
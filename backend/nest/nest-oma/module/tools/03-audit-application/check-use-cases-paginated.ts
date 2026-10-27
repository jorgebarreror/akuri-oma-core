#!/usr/bin/env ts-node
/**
 * Tool: check-use-cases-paginated
 * en: Verifies list/search/find-all use cases return PaginatedResult<T> (rule pagination).
 * es: Verifica que los use cases list/search/find-all devuelven PaginatedResult<T>.
 * USAGE: ts-node check-use-cases-paginated.ts <use-cases-root>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-use-cases-paginated.ts <use-cases-root>'); process.exit(2); }

const files: string[] = [];
const walk = (d: string): void => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.use-case\.ts$/.test(e.name) && !e.name.endsWith('.spec.ts')) files.push(p);
  }
};
walk(dir);

// A list-like NAME is not enough: "view" use-cases are VIEW QUERIES (single read-model
// projections, e.g. borrower.view) — NOT lists. The deterministic gate (pagination.rule)
// only checks `list|search|get-all|find-all|paginated` names; a view projection returning
// an array is still a read-model query, not a list endpoint, so it does NOT require
// PaginatedResult<T>. Tool aligns to the gate (rule: tools align to the gate).
const listLike = (name: string) => /find-all|list|search|get-all|paginated/.test(name);
const violations: string[] = [];
for (const f of files) {
  const name = path.basename(f);
  if (!listLike(name)) continue;
  const c = fs.readFileSync(f, 'utf8');
  // A list-like NAME is not enough: a "shared view" (single read-model, no array)
  // is a VIEW QUERY, not a LIST — only actual list returns need pagination.
  const returnsArray = /Promise\s*<\s*[^>]+\[\s*\]\s*>/.test(c) || /Promise\s*<\s*[^>]+\[\s*\]\s*>|\[\s*\]\s*>/.test(c);
  if (!returnsArray && !/PaginatedResult</.test(c)) continue;
  if (!/PaginatedResult</.test(c)) violations.push(name);
}
if (violations.length > 0) {
  console.log(`FAIL: list/search/find-all use case(s) not returning PaginatedResult<T>: ${violations.join(', ')} (rule pagination).`);
  process.exit(1);
}
console.log('PASS: list/search/find-all use cases return PaginatedResult<T> (rule pagination).');
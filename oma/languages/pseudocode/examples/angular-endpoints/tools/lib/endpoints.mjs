import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

/** Data-service files under <root>/business/data/*.ts */
export function dataServices(root) {
  const dir = path.join(root, 'business', 'data');
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith('.ts'))
    .map((f) => path.join(dir, f));
}

const HTTP_RE = /\.(get|post|put|patch|delete)\s*(?:<([^>]*)>)?\s*\(\s*[`'"]([^`'"]+)[`'"]/i;

/** Extract declared endpoints from data-service sources. */
export function extractEndpoints(files) {
  const out = [];
  for (const file of files) {
    const text = readFileSync(file, 'utf8');
    for (const line of text.split(/\r?\n/)) {
      const m = HTTP_RE.exec(line);
      if (!m) continue;
      out.push({
        method: m[1].toUpperCase(),
        type: m[2] ?? '',
        rawPath: m[3],
        file,
      });
    }
  }
  return out;
}

/** Collapse `${id}` route params so duplicates are detected across syntaxes. */
export function normalizePath(p) {
  return p.replace(/\$\{[^}]+\}/g, ':param');
}

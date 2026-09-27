#!/usr/bin/env ts-node
/**
 * Tool: check-response-dto
 * en: Verifies a response DTO has a static from(...) mapper when applicable and every property
 *     carries @ApiProperty/@ApiPropertyOptional/@ApiResponseProperty (invisible to Swagger/SDK
 *     otherwise).
 * es: Verifica que un response DTO tiene mapper static from(...) y @ApiProperty en cada propiedad.
 * USAGE: ts-node check-response-dto.ts <response-dto-file>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-response-dto.ts <response-dto-file>'); process.exit(2); }
if (!fs.existsSync(file)) { console.log('FAIL: response DTO not found.'); process.exit(1); }

const c = fs.readFileSync(file, 'utf8');
const name = path.basename(file);

if (!/static\s+from\s*\(/.test(c) && !/static\s+of\s*\(/.test(c)) {
  console.log(`FAIL: response DTO ${name} lacks a static from(...) mapper.`);
  process.exit(1);
}

// Properties are declared in each class body BEFORE the first method (static/async/get/set/
// constructor). Extracting the whole file body also picks up object-literal keys inside
// from(...) mappers, which are NOT DTO properties — restrict to the class declaration region.
const classes = Array.from(c.matchAll(/export\s+(?:abstract\s+)?class\s+\w+[^{]*\{([\s\S]*?)\n\}\s*(?:\nexport|$)/g));
let body = '';
for (const m of classes) {
  const classBody = m[1];
  const method = classBody.match(/\n\s{2,}(?:static\s+|async\s+)?(?:get\s+|set\s+)?[\w]+\s*\(/);
  if (method && typeof method.index === 'number') {
    body += '\n' + classBody.slice(0, method.index);
  } else {
    body += '\n' + classBody;
  }
}

const props = Array.from(body.matchAll(/^\s{2,}(?:readonly\s+|public\s+|protected\s+|private\s+)?([a-zA-Z_$][\w$]*)\s*:\s*[^=;\n]+/gm))
  .map(m => m[1])
  .filter(p => !['constructor'].includes(p));

const decorated = new Set(
  Array.from(c.matchAll(/@ApiProperty(?:Optional)?\([^)]*\)\s*\n\s*(?:readonly\s+|public\s+|protected\s+|private\s+)?([a-zA-Z_$][\w$]*)\s*:/g))
    .map(m => m[1])
);
const respDecorated = new Set(
  Array.from(c.matchAll(/@ApiResponseProperty\([^)]*\)\s*\n\s*(?:readonly\s+|public\s+|protected\s+|private\s+)?([a-zA-Z_$][\w$]*)\s*:/g))
    .map(m => m[1])
);

const missing = props.filter(p => !decorated.has(p) && !respDecorated.has(p));
if (missing.length > 0) {
  console.log(`FAIL: DTO property(ies) without @ApiProperty: ${missing.join(', ')} (invisible to Swagger/SDK).`);
  process.exit(1);
}
console.log(`PASS: response DTO has static from(...) + @ApiProperty on every property.`);
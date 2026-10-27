#!/usr/bin/env ts-node
/**
 * Tool: check-storage-rules
 * en: Verifies the Firebase Storage rules file follows the hardened policy:
 *     1) no global `allow read, write: if true` / `if request.auth != null` catch-all,
 *     2) size cap present (request.resource.size),
 *     3) contentType allowlist present (request.resource.contentType.matches),
 *     4) `/tasks` is NOT publicly writable (must require request.auth),
 *     5) default match denies everything.
 * es: Verifica que las reglas de Firebase Storage cumplan la política endurecida.
 * USAGE: ts-node check-storage-rules.ts <storage.rules>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-storage-rules.ts <storage.rules>'); process.exit(2); }
if (!fs.existsSync(file)) { console.log('FAIL: rules file not found.'); process.exit(1); }

const content = fs.readFileSync(file, 'utf8');
const problems: string[] = [];

// 1) No permissive catch-all: a bare `allow read, write: if true` or
//    `allow read, write: if request.auth != null` (no size/contentType guards) is forbidden.
if (/(allow\s+read,\s*write:\s*if\s+true)/.test(content)) {
  problems.push('forbidden permissive catch-all `allow read, write: if true`.');
}
if (/allow\s+read,\s*write:\s*if\s+request\.auth\s*!=\s*null/.test(content)) {
  problems.push('forbidden bare catch-all `allow read, write: if request.auth != null` (no size/contentType guards).');
}

// 2) Size cap must be present somewhere in write rules.
if (!/request\.resource\.size/.test(content)) {
  problems.push('missing size cap (request.resource.size).');
}

// 3) ContentType allowlist must be present.
if (!/request\.resource\.contentType\.matches/.test(content)) {
  problems.push('missing contentType allowlist (request.resource.contentType.matches).');
}

// 4) /tasks must require auth for writes (not public).
const tasksMatch = content.match(/match\s+\/tasks\/\{allPaths=\*\*\}\s*{([^}]*)}/);
if (!tasksMatch) {
  problems.push('missing /tasks match block.');
} else {
  const block = tasksMatch[1];
  if (!/request\.auth/.test(block)) {
    problems.push('/tasks write does not require auth (was public).');
  }
}

// 5) Default catch-all must deny everything.
const defaultMatch = content.match(/match\s+\/\{allPaths=\*\*\}\s*{([^}]*)}/);
if (!defaultMatch) {
  problems.push('missing default deny-all match block.');
} else if (!/allow\s+read,\s*write:\s*if\s+false/.test(defaultMatch[1])) {
  problems.push('default match block does not deny all (`allow read, write: if false`).');
}

if (problems.length > 0) {
  console.log(`FAIL: ${file}`);
  for (const p of problems) console.log(`  - ${p}`);
  process.exit(1);
}
console.log(`PASS: ${file} follows the hardened storage policy.`);
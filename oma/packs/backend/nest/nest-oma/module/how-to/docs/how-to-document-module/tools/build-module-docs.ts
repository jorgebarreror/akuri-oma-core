#!/usr/bin/env ts-node
/**
 * Builder: build-module-docs (local how-to-document-module)
 * en: Deterministic builder. Scaffolds the canonical docs set of a module:
 *     docs/info/{01-purpose,02-strategies,03-capabilities,04-coherence,05-warnings}.md,
 *     docs/error-catalog.md and README.md. Idempotent, non-destructive. Content is a
 *     STRICT skeleton — fill with real substance (no filler; verified by check-info-canonical
 *     / check-no-filler / check-readme-substance).
 * es: Builder determinista. Scaffolding del set documental canónico del módulo con
 *     contenido-esqueleto estricto que se rellena con sustancia real (sin filler).
 * USAGE: ts-node build-module-docs.ts --module-dir <abs> --entity <kebab> --title <Human Title>
 *        [--action create|audit|fix]
 * EXIT:  0 = PASS (create/fix always pass; audit only if every artifact conforms), 1 = FAIL
 */
import * as path from 'path';
import { applyArtifact, arg, biling, finish, kebabToPascal, toolAction } from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const moduleDir = arg(process.argv.slice(2), 'module-dir');
const title = arg(process.argv.slice(2), 'title');

if (!moduleDir || !title) {
  console.error('USAGE: build-module-docs.ts --module-dir <abs> --title <Human Title>');
  process.exit(1);
}

const docs: Record<string, string> = {
  '01-purpose.md': `# Purpose — ${title}\n\n> Scaffold — replace with the module's real purpose. No filler allowed.\n\n- What business problem does this module solve?\n- Who consumes its capabilities?\n`,
  '02-strategies.md': `# Strategies — ${title}\n\n> Scaffold — replace with the real strategies/decisions.\n\n- Dominant paths and primary use-cases.\n`,
  '03-capabilities.md': `# Capabilities — ${title}\n\n> Scaffold — replace with the real capability list.\n\n- Capability 1\n- Capability 2\n`,
  '04-coherence.md': `# Coherence — ${title}\n\n> Scaffold — align docs with the A3 artifacts (no contradictions; see check-declared-built).\n`,
  '05-warnings.md': `# Warnings — ${title}\n\n> Scaffold — record approved exceptions (@akuri-exempt) here. One bullet per exception.\n`,
  'error-catalog.md': `# Error Catalog — ${title}\n\n> Scaffold — catalog every domain error (see how-to-create-domain-errors).\n\n| Code | Class | Message |\n|---|---|---|\n`,
  'README.md': `# ${title}\n\nModules: ${kebabToPascal(title) || title}. See docs/info/ and docs/error-catalog.md.\n`,
};

let ok = true;
for (const [name, content] of Object.entries(docs)) {
  const sub = name === 'error-catalog.md' ? 'docs' : name === 'README.md' ? '' : 'docs/info';
  ok = applyArtifact(action, path.join(moduleDir, sub, name), content) && ok;
}

console.log('Verify with check-info-canonical / check-info-prefix / check-error-catalog-doc / check-readme');
finish(ok);
// akuri-docs — a skills capability on the `ctx.skills` seam.
//
// Ships the SKILL.md that drives uniform documentation: contract, editions,
// deterministic gate (check-docs.py), PDF build and MkDocs portal. The plugin
// only registers the skill; the protocol and tools live under protocol/ and
// tools/.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const manifest = {
  schemaVersion: 1,
  id: 'akuri-docs',
  label: 'Akuri Docs',
  kind: 'skills',
};

const SKILL_IDS = ['akuri-docs'];

function readFrontmatter(file) {
  const text = readFileSync(file, 'utf8');
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  if (!match) return {};
  const out = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
    if (kv) out[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, '');
  }
  return out;
}

export async function define(ctx) {
  const dir = fileURLToPath(new URL('.', import.meta.url));
  const disposers = SKILL_IDS.map((id) => {
    const skillDir = path.join(dir, 'skills', id);
    const file = path.join(skillDir, 'SKILL.md');
    const frontmatter = readFrontmatter(file);
    return ctx.skills.register({
      id,
      name: frontmatter.name ?? id,
      label: frontmatter.name ?? id,
      description: frontmatter.description ?? '',
      dir: skillDir,
      file,
      origin: 'capability',
    });
  });
  return () => {
    for (const dispose of disposers) dispose();
  };
}

// akuri-quality-skills — a skills capability on the `ctx.skills` seam.
//
// The capability ships SKILL.md documents; the studio catalog reads them from
// the capability store, and this plugin exposes the same entries at runtime so
// a consumer can list or read them without touching the filesystem contract.
// The plugin is read-only: it registers and disposes, nothing else.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const manifest = {
  schemaVersion: 1,
  id: 'akuri-quality-skills',
  label: 'Akuri Quality Skills',
  kind: 'skills',
};

const SKILL_IDS = [
  'akuri-verify',
  'akuri-security-review',
  'akuri-tdd',
  'akuri-context-budget',
];

// Single-line frontmatter fields only: the skills keep `description` on one
// line so the catalog and this plugin read the same value.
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

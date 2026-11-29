// akuri-workflow — a skills capability on the `ctx.skills` seam.
//
// Four manual skills that drive the Akuri-OMA work layer: backlog -> ficha
// (on-course) -> story verification -> manual protocol. The capability ships the
// SKILL.md documents; the studio catalog reads them from the capability store,
// and this plugin exposes the same entries at runtime.
//
// The plugin is read-only: it registers and disposes, nothing else. The skills
// are invoked by the navigator, never started by the model on its own.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const manifest = {
  schemaVersion: 1,
  id: 'akuri-workflow',
  label: 'Akuri Workflow',
  kind: 'skills',
};

const SKILL_IDS = [
  'akuri-backlog',
  'akuri-ficha',
  'akuri-story-verify',
  'akuri-manual-protocol',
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

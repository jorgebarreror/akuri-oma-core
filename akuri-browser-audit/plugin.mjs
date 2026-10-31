// akuri-browser-audit — a skills capability on the `ctx.skills` seam.
//
// Ships the SKILL.md that turns UI acceptance criteria into a deterministic
// browser audit (spec + exit code), plus the runner and the report checker under
// tools/. The plugin only registers the skill; the navigator invokes it.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const manifest = {
  schemaVersion: 1,
  id: 'akuri-browser-audit',
  label: 'Akuri Browser Audit',
  kind: 'skills',
};

const SKILL_IDS = ['akuri-browser-audit'];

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

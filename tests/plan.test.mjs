import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';
import { parseAdl } from '../src/adl.mjs';
import { loadData } from '../src/datalite.mjs';
import { buildPlan, planBlocks, planBindPaths, PLAN_SCHEMA } from '../src/plan.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFileSync(path.join(ROOT, rel), 'utf8');
const flatten = (nodes) => nodes.flatMap((n) => [n, ...flatten(n.children ?? [])]);

describe('design plan', () => {
  it('builds a renderer-agnostic plan from page + layout + data', () => {
    const page = parseAdl(read('examples/index.adl'), 'index.adl');
    const layout = parseAdl(read('examples/landing.adl'), 'landing.adl');
    const data = loadData(read('examples/data/index.data.yaml'));
    const plan = buildPlan({ page, layout, data });

    assert.equal(plan.schemaVersion, PLAN_SCHEMA);
    assert.equal(plan.theme.ds, 'akuri');
    assert.equal(plan.theme.mode, 'light');
    assert.equal(plan.meta.pageSlug, 'index');
    assert.equal(plan.meta.layoutName, 'landing');
    assert.ok(flatten(plan.layout).some((n) => n.kind === 'AREA' && n.name === 'header'));
    assert.ok(flatten(plan.page).some((n) => n.kind === 'AREA' && n.name === 'body'));
  });

  it('keeps directives apart from block children', () => {
    const page = parseAdl(read('examples/index.adl'), 'index.adl');
    const plan = buildPlan({ page, layout: null });
    const blocks = planBlocks(plan);
    assert.ok(blocks.some((b) => b.kind === 'SECTION' && b.name === 'hero'));
    assert.ok(!blocks.some((b) => b.kind === 'USES' || b.kind === 'THEME'));
  });

  it('lists the bind paths', () => {
    const page = parseAdl(read('examples/index.adl'), 'index.adl');
    const plan = buildPlan({ page, layout: null });
    const binds = planBindPaths(plan);
    assert.ok(binds.includes('data.hero.title'));
    assert.ok(binds.includes('data.hero.cta'));
  });

  it('requires a parsed page', () => {
    assert.throws(() => buildPlan({}), /requires a parsed page/);
  });
});

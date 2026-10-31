#!/usr/bin/env node
/**
 * audit.mjs — runner determinista de auditoría de persona.
 *
 * Uso:
 *   node tools/audit.mjs spec.json [--out out] [--repo .] [--allow-dirty]
 *
 * Contrato: 0 = PASS, 1 = FAIL, 2 = BLOCKED (setup, spec, commit o árbol).
 * El veredicto sale de aserciones, no de la lectura del modelo.
 */
import { chromium } from 'playwright-core';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
const opts = { out: 'out', repo: process.cwd(), allowDirty: false };
const positional = [];
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--out') opts.out = args[++i];
  else if (a === '--repo') opts.repo = args[++i];
  else if (a === '--allow-dirty') opts.allowDirty = true;
  else if (a === '--help' || a === '-h') {
    console.log('usage: node tools/audit.mjs <spec.json> [--out <dir>] [--repo <dir>] [--allow-dirty]');
    process.exit(0);
  } else positional.push(a);
}

const specPath = positional[0];
if (!specPath) {
  console.error('usage: node tools/audit.mjs <spec.json> [--out <dir>] [--repo <dir>] [--allow-dirty]');
  process.exit(2);
}

const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const interp = (s, vars) =>
  typeof s === 'string' ? s.replace(/\{\{(\w+)\}\}/g, (_, k) => vars[k] ?? '') : s;
const safe = (s) => String(s).replace(/[^a-zA-Z0-9._-]/g, '-');
const matchesAny = (patterns, text) =>
  (patterns || []).some((p) => {
    try {
      return new RegExp(p).test(text);
    } catch {
      return text.includes(p);
    }
  });

const startedAt = new Date();
const runId = `run-${startedAt.toISOString().replace(/[:.]/g, '-')}`;
await fs.mkdir(path.join(opts.out, 'evidence'), { recursive: true });

let spec;
try {
  spec = JSON.parse(await fs.readFile(specPath, 'utf8'));
} catch (e) {
  console.error(`spec error: ${e.message}`);
  process.exit(2);
}
const specHash = sha(await fs.readFile(specPath));
if (!spec.story || !spec.baseURL || !Array.isArray(spec.steps) || spec.steps.length === 0) {
  console.error('spec inválido: requiere story, baseURL y steps[]');
  process.exit(2);
}

const policies = {
  requireCleanTree: true,
  failOnConsoleError: true,
  allowedConsoleErrors: [],
  failOnFailedRequest: true,
  allowedFailedRequests: [],
  failOnHttpStatus: 400,
  allowedHttpErrors: [],
  ...(spec.policies || {}),
};
const vars = { runId, ...(spec.vars || {}) };
const base = String(spec.baseURL).replace(/\/+$/, '');

function git(...a) {
  try {
    return execFileSync('git', ['-C', opts.repo, ...a], { encoding: 'utf8' }).trim();
  } catch {
    return null;
  }
}
const commit = git('rev-parse', 'HEAD');
const dirty = (git('status', '--porcelain') || '') !== '';

let blocked = null;
if (!commit) blocked = `no se pudo leer el commit en ${opts.repo}`;
else if (dirty && policies.requireCleanTree && !opts.allowDirty) {
  blocked = 'árbol sucio: commitéalo o usa --allow-dirty (run exploratorio)';
}

if (!blocked) {
  try {
    const res = await fetch(base, { signal: AbortSignal.timeout(5000), redirect: 'manual' });
    if (res.status >= 500) blocked = `setup: ${base} respondió ${res.status}`;
  } catch (e) {
    blocked = `setup: ${base} no responde (${e.message})`;
  }
}

const results = [];
const cleanupResults = [];
const consoleErrors = [];
const failedRequests = [];
const httpErrors = [];
const artifacts = [];
let stopped = false;
let browser;
let context;
let page;

async function shot(label) {
  if (!page) return null;
  const file = path.join(opts.out, 'evidence', `${safe(label)}.png`);
  await page.screenshot({ path: file, fullPage: true });
  const buf = await fs.readFile(file);
  artifacts.push({ file: path.relative(opts.out, file), sha256: sha(buf), bytes: buf.length });
  return path.relative(opts.out, file);
}

function locator(step) {
  if (step.testId) return page.getByTestId(step.testId).first();
  if (step.role) {
    return page
      .getByRole(step.role, step.name ? { name: step.name, exact: !!step.exact } : {})
      .first();
  }
  if (step.selector) return page.locator(step.selector).first();
  return null;
}

function requireLocator(step) {
  const loc = locator(step);
  if (!loc) throw new Error('el paso necesita selector, role o testId');
  return loc;
}

async function runStep(raw, idx, kind = 'step') {
  const step = { id: raw.id || `s${idx + 1}`, ac: raw.ac || null, title: raw.title || raw.action };
  const value = interp(raw.value, vars);
  try {
    switch (raw.action) {
      case 'goto': {
        const url = value || `${base}${interp(raw.path || '/', vars)}`;
        const res = await page.goto(url, {
          waitUntil: raw.waitUntil || 'load',
          timeout: raw.timeout || 30000,
        });
        if (res && res.status() >= 400) throw new Error(`HTTP ${res.status()} en ${url}`);
        break;
      }
      case 'reload':
        await page.reload({ waitUntil: 'load' });
        break;
      case 'fill':
        await requireLocator(raw).fill(value);
        break;
      case 'click':
        await requireLocator(raw).click();
        break;
      case 'press':
        await requireLocator(raw).press(value);
        break;
      case 'expectText': {
        const loc = locator(raw) || page.locator('body').first();
        const text = (await loc.innerText()) ?? '';
        if (!text.includes(value)) {
          throw new Error(`esperado ${JSON.stringify(value)}, observado ${JSON.stringify(text.trim().slice(0, 200))}`);
        }
        break;
      }
      case 'expectValue': {
        const got = await requireLocator(raw).inputValue();
        if (got !== value) throw new Error(`esperado ${JSON.stringify(value)}, observado ${JSON.stringify(got)}`);
        break;
      }
      case 'expectVisible':
        if (!(await requireLocator(raw).isVisible())) throw new Error('elemento no visible');
        break;
      case 'expectHidden':
        if (await requireLocator(raw).isVisible()) throw new Error('elemento todavía visible');
        break;
      case 'expectUrl': {
        const url = page.url();
        if (!url.includes(value)) throw new Error(`esperado URL con ${JSON.stringify(value)}, observado ${url}`);
        break;
      }
      case 'wait':
        await page.waitForTimeout(Number(value) || 500);
        break;
      case 'eval':
        await page.evaluate(value);
        break;
      case 'screenshot':
        break;
      default:
        throw new Error(`acción desconocida: ${raw.action}`);
    }
    const artifact = await shot(step.id);
    const entry = { ...step, result: 'PASS', observed: artifact };
    (kind === 'cleanup' ? cleanupResults : results).push(entry);
    return true;
  } catch (e) {
    const artifact = await shot(`${kind === 'cleanup' ? 'cleanup-' : ''}${step.id}-fail`).catch(() => null);
    const entry = {
      ...step,
      result: 'FAIL',
      observed: `${e.message.split('\n')[0]}${artifact ? ` (${artifact})` : ''}`,
    };
    (kind === 'cleanup' ? cleanupResults : results).push(entry);
    return false;
  }
}

if (!blocked) {
  try {
    browser = await chromium.launch({
      executablePath: spec.executablePath || process.env.CHROME_PATH || '/usr/bin/google-chrome',
      args: ['--no-sandbox', ...(spec.chromeArgs || [])],
    });
  } catch (e) {
    blocked = `browser launch failed: ${e.message}`;
  }
}

if (!blocked) {
  const contextOpts = { viewport: spec.viewport || { width: 1280, height: 800 } };
  if (spec.persona?.storageState) contextOpts.storageState = spec.persona.storageState;
  context = await browser.newContext(contextOpts);
  page = await context.newPage();

  page.on('console', (m) => {
    if (m.type() === 'error') consoleErrors.push(m.text());
  });
  page.on('pageerror', (e) => consoleErrors.push(String(e)));
  page.on('requestfailed', (r) =>
    failedRequests.push(`${r.method()} ${r.url()} ${r.failure()?.errorText || ''}`),
  );
  page.on('response', (r) => {
    if (r.status() >= policies.failOnHttpStatus) httpErrors.push(`${r.status()} ${r.url()}`);
  });

  for (let i = 0; i < spec.steps.length; i++) {
    const ok = await runStep(spec.steps[i], i);
    if (!ok) {
      stopped = true;
      for (let j = i + 1; j < spec.steps.length; j++) {
        const raw = spec.steps[j];
        results.push({
          id: raw.id || `s${j + 1}`,
          ac: raw.ac || null,
          title: raw.title || raw.action,
          result: 'SKIPPED',
          observed: 'no ejecutado tras el primer FAIL',
        });
      }
      break;
    }
  }

  for (let i = 0; i < (spec.cleanup || []).length; i++) {
    await runStep(spec.cleanup[i], i, 'cleanup');
  }
}

const policyViolations = [];
const realConsoleErrors = consoleErrors.filter(
  (e) => !matchesAny(policies.allowedConsoleErrors, e),
);
const realFailedRequests = failedRequests.filter(
  (e) => !matchesAny(policies.allowedFailedRequests, e),
);
const realHttpErrors = httpErrors.filter((e) => !matchesAny(policies.allowedHttpErrors, e));

if (!blocked && policies.failOnConsoleError && realConsoleErrors.length) {
  policyViolations.push(`errores de consola: ${realConsoleErrors.slice(0, 5).join(' | ')}`);
}
if (!blocked && policies.failOnFailedRequest && realFailedRequests.length) {
  policyViolations.push(`peticiones fallidas: ${realFailedRequests.slice(0, 5).join(' | ')}`);
}
if (!blocked && realHttpErrors.length) {
  policyViolations.push(`HTTP >= ${policies.failOnHttpStatus}: ${realHttpErrors.slice(0, 5).join(' | ')}`);
}

const cleanupFailed = cleanupResults.some((r) => r.result === 'FAIL');
const stepsFailed = results.some((r) => r.result === 'FAIL');

const verdict = blocked
  ? 'BLOCKED'
  : stepsFailed || cleanupFailed || policyViolations.length
    ? 'FAIL'
    : results.every((r) => r.result === 'PASS')
      ? 'PASS'
      : 'FAIL';
const exitCode = verdict === 'PASS' ? 0 : verdict === 'FAIL' ? 1 : 2;

if (browser) await browser.close().catch(() => {});

const durationMs = Date.now() - startedAt.getTime();
const result = {
  story: spec.story,
  run: runId,
  persona: spec.persona?.id || null,
  commit,
  dirty,
  exitCode,
  verdict,
  blocked,
  specPath,
  specHash,
  base,
  startedAt: startedAt.toISOString(),
  durationMs,
  policies,
  steps: results,
  cleanup: cleanupResults,
  consoleErrors: realConsoleErrors,
  failedRequests: realFailedRequests,
  httpErrors: realHttpErrors,
  policyViolations,
  artifacts,
};
await fs.writeFile(path.join(opts.out, 'result.json'), JSON.stringify(result, null, 2));
await fs.copyFile(specPath, path.join(opts.out, 'spec.json'));

const rows = [...results, ...cleanupResults]
  .map((r) => `| ${r.id} | ${r.ac || '-'} | ${r.title} | ${r.result} | ${r.observed || ''} |`)
  .join('\n');
const report = `---
story: ${spec.story}
run: ${runId}
persona: ${spec.persona?.id || 'n/a'}
commit: ${commit || 'n/a'}
dirty: ${dirty}
exit_code: ${exitCode}
verdict: ${verdict}
spec_sha256: ${specHash}
---

# ${spec.story} — ${runId}

- Base: ${base}
- Commit: ${commit || 'n/a'} (dirty: ${dirty})
- Verdict: ${verdict} (exit ${exitCode})
- Blocked: ${blocked || 'no'}

| Step | AC | Title | Result | Evidence / observed |
|---|---|---|---|---|
${rows}

- Console errors: ${realConsoleErrors.length}
- Failed requests: ${realFailedRequests.length}
- HTTP errors: ${realHttpErrors.length}
- Policy violations: ${policyViolations.length}
- Artifacts hashed (sha256): ${artifacts.length}
${stopped ? '- Run stopped at first FAIL (protocol rule).' : ''}
${cleanupFailed ? '- Cleanup had FAILures.' : ''}
`;
await fs.writeFile(path.join(opts.out, `${runId}.md`), report);

console.log(`${verdict} ${spec.story} ${runId} (exit ${exitCode})`);
for (const r of [...results, ...cleanupResults]) {
  console.log(`  ${r.result.padEnd(8)} ${r.id} ${r.title}${r.observed ? ` -> ${r.observed}` : ''}`);
}
for (const v of policyViolations) console.log(`  POLICY  ${v}`);
console.log(`  report: ${path.join(opts.out, `${runId}.md`)}`);
process.exit(exitCode);

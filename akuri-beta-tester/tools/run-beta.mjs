#!/usr/bin/env node
/**
 * run-beta.mjs — arnés de beta testing determinista.
 *
 *   node tools/run-beta.mjs --plan <plan.json> [--repo <dir>] [--out <dir>] [--exploratory]
 *
 * Contrato: 0 = PASS, 1 = FAIL, 2 = BLOCKED.
 * El veredicto sale de los códigos de salida de los specs, no de la lectura del modelo.
 *
 * Guardas que este runner hace cumplir (protocolo BETA-TESTING §2, §7):
 *   - autorización declarada (ADR existente + plan firmado con alcance),
 *   - solo hosts locales,
 *   - estado efímero bajo stateDir,
 *   - entorno mínimo (sin heredar credenciales),
 *   - limpieza obligatoria, incluso si un paso falla.
 */
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import { existsSync, openSync, closeSync } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CAP_ROOT = path.resolve(HERE, '..');
const DEFAULT_AUDIT = path.resolve(CAP_ROOT, '..', 'akuri-browser-audit', 'tools', 'audit.mjs');
const PROTOCOL = 'BETA-PROTOCOL@1.0.0';
const CAPABILITY = 'akuri-beta-tester@1.0.0';

const args = process.argv.slice(2);
const opts = { repo: process.cwd(), plan: null, out: null, exploratory: false };
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--plan') opts.plan = args[++i];
  else if (a === '--repo') opts.repo = args[++i];
  else if (a === '--out') opts.out = args[++i];
  else if (a === '--exploratory') opts.exploratory = true;
  else if (a === '--help' || a === '-h') {
    console.log('usage: node tools/run-beta.mjs --plan <plan.json> [--repo <dir>] [--out <dir>] [--exploratory]');
    process.exit(0);
  }
}
if (!opts.plan) {
  console.error('usage: node tools/run-beta.mjs --plan <plan.json> [--repo <dir>] [--out <dir>] [--exploratory]');
  process.exit(2);
}

opts.repo = path.resolve(opts.repo);
const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rel = (p, base) => path.relative(base, p).split(path.sep).join('/');
const nowStamp = () => new Date().toISOString();

function git(...a) {
  try {
    return execFileSync('git', ['-C', opts.repo, ...a], { encoding: 'utf8' }).trim();
  } catch {
    return null;
  }
}

let plan;
try {
  plan = JSON.parse(await fs.readFile(opts.plan, 'utf8'));
} catch (e) {
  console.error(`plan inválido: ${e.message}`);
  process.exit(2);
}

const run = String(plan.run || 'BETA-UNNAMED');
const stateDir = path.resolve(opts.repo, plan.sandbox?.stateDir || path.join('/tmp/akuri-beta', run));
const outDir = path.resolve(opts.out || path.join(stateDir, 'run'));
const allowedHosts = new Set(
  (plan.sandbox?.allowedHosts?.length ? plan.sandbox.allowedHosts : ['127.0.0.1', 'localhost']).map((h) =>
    String(h).toLowerCase(),
  ),
);

await fs.mkdir(outDir, { recursive: true });
await fs.writeFile(path.join(outDir, 'plan.json'), JSON.stringify(plan, null, 2));

const commit = git('rev-parse', 'HEAD');
const dirty = (git('status', '--porcelain') || '') !== '';
const requireClean = plan.policies?.requireCleanTree !== false;
const exploratory = opts.exploratory || !requireClean || dirty;

/* ---------- P0: autorización, hosts y sandbox ---------- */

const blocks = [];
const auth = plan.authorization || {};

if (!plan.sandbox || plan.sandbox.mode !== 'local-isolated') {
  blocks.push('sandbox.mode debe ser "local-isolated"');
}
if (!auth.adr) blocks.push('falta authorization.adr: no hay autorización declarada');
else {
  const adrPath = path.resolve(opts.repo, auth.adr);
  if (!existsSync(adrPath)) blocks.push(`el ADR no existe: ${auth.adr}`);
  else {
    const text = (await fs.readFile(adrPath, 'utf8')).toLowerCase();
    if (!text.includes('beta')) blocks.push(`el ADR ${auth.adr} no autoriza beta testing (no menciona "beta")`);
  }
}
if (!auth.approvedBy) blocks.push('falta authorization.approvedBy: el plan no está firmado');
if (!auth.scope) blocks.push('falta authorization.scope: alcance no declarado');
if (plan.sandbox?.networkPolicy && plan.sandbox.networkPolicy !== 'localhost-only') {
  blocks.push(`networkPolicy "${plan.sandbox.networkPolicy}" no permitida (solo localhost-only)`);
}

function checkHost(url, label) {
  if (!url) return;
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    blocks.push(`${label} no es una URL válida: ${url}`);
    return;
  }
  if (!['http:', 'https:'].includes(parsed.protocol)) {
    blocks.push(`${label} usa protocolo no permitido: ${parsed.protocol}`);
  } else if (!allowedHosts.has(parsed.hostname.toLowerCase())) {
    blocks.push(`${label} apunta a un host no autorizado: ${parsed.hostname} (permitidos: ${[...allowedHosts].join(', ')})`);
  }
}
checkHost(plan.target?.baseURL, 'target.baseURL');
checkHost(plan.sandbox?.start?.readyUrl, 'sandbox.start.readyUrl');

const specs = Array.isArray(plan.specs) ? plan.specs : [];
if (!specs.length) blocks.push('el plan no declara specs');
const resolvedSpecs = [];
for (const s of specs) {
  if (!s?.id || !s?.file) {
    blocks.push('cada spec necesita id y file');
    continue;
  }
  const file = path.resolve(opts.repo, s.file);
  if (!existsSync(file)) {
    blocks.push(`no existe el spec ${s.file}`);
    continue;
  }
  try {
    const spec = JSON.parse(await fs.readFile(file, 'utf8'));
    checkHost(spec.baseURL, `spec ${s.id}.baseURL`);
    if (!Array.isArray(spec.steps) || !spec.steps.length) blocks.push(`spec ${s.id} sin steps`);
    if (!spec.acs?.length) blocks.push(`spec ${s.id} sin acs declarados`);
    resolvedSpecs.push({ id: String(s.id), file, spec });
  } catch (e) {
    blocks.push(`spec ${s.id} inválido: ${e.message}`);
  }
}
if (dirty && requireClean && !opts.exploratory) {
  blocks.push('árbol sucio y requireCleanTree=true: commitea el plan y los specs, o usa --exploratory');
}

const auditRunner = process.env.BROWSER_AUDIT_RUNNER || DEFAULT_AUDIT;
if (!existsSync(auditRunner)) blocks.push(`falta el runner de auditoría: ${auditRunner}`);

/* ---------- P2..P4: sandbox, ejecución, evidencia ---------- */

const findings = [];
const subRuns = [];
const cleanupResults = [];
let child = null;
let logFd = null;
const appLog = path.join(outDir, 'app.log');
let blockedBy = blocks.length ? blocks[0] : null;
const startedAt = new Date();

function addFinding(severity, area, title, evidence) {
  findings.push({ id: `F${String(findings.length + 1).padStart(2, '0')}`, severity, area, title, evidence });
}

function sandboxEnv() {
  if ((plan.sandbox?.envPolicy || 'minimal') === 'inherit') {
    return { ...process.env, ...(plan.sandbox.env || {}) };
  }
  const base = {};
  for (const k of ['PATH', 'HOME', 'LANG', 'LC_ALL', 'TMPDIR', 'SHELL', 'USER']) {
    if (process.env[k]) base[k] = process.env[k];
  }
  return { ...base, ...(plan.sandbox.env || {}) };
}

async function waitReady(url, timeoutMs) {
  if (!url) {
    await sleep(1000);
    return;
  }
  const deadline = Date.now() + (timeoutMs || 30000);
  let last = 'sin respuesta';
  while (Date.now() < deadline) {
    if (child && child.exitCode !== null) throw new Error(`el proceso terminó antes de responder (exit ${child.exitCode})`);
    try {
      const res = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(1500) });
      if (res.status < 500) return;
      last = `HTTP ${res.status}`;
    } catch (e) {
      last = e.message;
    }
    await sleep(400);
  }
  throw new Error(`no respondió en ${timeoutMs}ms: ${last}`);
}

async function stopApp() {
  if (!child) return;
  const pid = child.pid;
  try {
    process.kill(-pid, 'SIGTERM');
  } catch {
    /* ya terminó */
  }
  await sleep(800);
  try {
    process.kill(-pid, 'SIGKILL');
  } catch {
    /* ya terminó */
  }
  child = null;
}

function runCleanup() {
  for (const step of plan.sandbox?.cleanup || []) {
    if (!Array.isArray(step?.cmd) || !step.cmd.length) {
      cleanupResults.push({ title: step?.title || 'cleanup', result: 'FAIL', exitCode: null, detail: 'cmd inválido' });
      continue;
    }
    const cwd = path.resolve(opts.repo, step.cwd || '.');
    try {
      execFileSync(step.cmd[0], step.cmd.slice(1), { cwd, stdio: 'pipe', encoding: 'utf8', timeout: 60000 });
      cleanupResults.push({ title: step.title || step.cmd.join(' '), result: 'PASS', exitCode: 0 });
    } catch (e) {
      cleanupResults.push({
        title: step.title || step.cmd.join(' '),
        result: 'FAIL',
        exitCode: e.status ?? null,
        detail: String(e.stderr || e.message).slice(0, 500),
      });
    }
  }
}

try {
  if (!blockedBy && plan.sandbox?.start?.cmd?.length) {
    const cwd = path.resolve(opts.repo, plan.sandbox.start.cwd || '.');
    logFd = openSync(appLog, 'a');
    child = spawn(plan.sandbox.start.cmd[0], plan.sandbox.start.cmd.slice(1), {
      cwd,
      detached: true,
      env: sandboxEnv(),
      stdio: ['ignore', logFd, logFd],
    });
    child.on('error', () => {});
    try {
      await waitReady(plan.sandbox.start.readyUrl, plan.sandbox.start.timeoutMs);
    } catch (e) {
      blockedBy = `sandbox: ${e.message}`;
      addFinding('S1', 'sandbox', 'la app no respondió dentro del timeout', e.message);
    }
  }

  if (!blockedBy) {
    for (const { id, file, spec } of resolvedSpecs) {
      const specOut = path.join(outDir, 'specs', id);
      await fs.mkdir(specOut, { recursive: true });
      const cmd = [process.execPath, auditRunner, file, '--out', specOut, '--repo', opts.repo];
      if (exploratory) cmd.push('--allow-dirty');
      let exitCode = 2;
      let stderr = '';
      try {
        execFileSync(cmd[0], cmd.slice(1), { encoding: 'utf8', stdio: 'pipe', timeout: 600000 });
        exitCode = 0;
      } catch (e) {
        exitCode = typeof e.status === 'number' ? e.status : 2;
        stderr = String(e.stderr || e.message || '').slice(0, 800);
      }
      let result = null;
      try {
        result = JSON.parse(await fs.readFile(path.join(specOut, 'result.json'), 'utf8'));
      } catch {
        /* se reporta abajo */
      }
      const verdict = result?.verdict || (exitCode === 0 ? 'PASS' : exitCode === 1 ? 'FAIL' : 'BLOCKED');
      subRuns.push({
        id,
        spec: rel(file, opts.repo),
        out: rel(specOut, outDir),
        exitCode,
        verdict,
        story: spec.story || result?.story || null,
        acs: spec.acs || [],
        steps: result?.steps?.length ?? 0,
        stderr: stderr || null,
      });

      if (verdict === 'BLOCKED') {
        addFinding('S1', id, 'spec bloqueado: setup, commit o spec no listo', result?.blocked || stderr || 'sin detalle');
        blockedBy = `spec ${id}: ${result?.blocked || 'BLOCKED'}`;
        break;
      }
      for (const step of result?.steps || []) {
        if (step.result === 'FAIL') {
          addFinding('S2', id, `AC ${step.ac || '?'} · ${step.title}`, step.observed || 'paso falló');
        }
      }
      for (const violation of result?.policyViolations || []) {
        addFinding('S2', id, 'violación de política', violation);
      }
      for (const step of result?.cleanup || []) {
        if (step.result === 'FAIL') {
          addFinding('S1', id, `limpieza: ${step.title}`, step.observed || 'falló');
        }
      }
    }
  }
} catch (e) {
  blockedBy = blockedBy || `error del arnés: ${e.message}`;
  addFinding('S1', 'harness', 'el arnés se detuvo', String(e.message));
} finally {
  await stopApp();
  if (logFd !== null) {
    try {
      closeSync(logFd);
    } catch {
      /* noop */
    }
  }
  runCleanup();
}

const cleanupFailed = cleanupResults.some((c) => c.result === 'FAIL');
if (cleanupFailed) addFinding('S1', 'cleanup', 'la limpieza no devolvió 0', 'revisar cleanup y stateDir');

const anyBlocked = subRuns.some((s) => s.verdict === 'BLOCKED');
const anyFailed = subRuns.some((s) => s.verdict === 'FAIL');
const verdict = blockedBy || anyBlocked ? 'BLOCKED' : anyFailed || cleanupFailed ? 'FAIL' : 'PASS';
const exitCode = verdict === 'PASS' ? 0 : verdict === 'FAIL' ? 1 : 2;

/* ---------- P4: artefactos con hash ---------- */

async function walk(dir) {
  const out = [];
  const entries = await fs.readdir(dir, { withFileTypes: true, recursive: true });
  for (const e of entries) {
    if (e.isFile()) out.push(path.join(e.parentPath ?? e.path, e.name));
  }
  return out;
}

const artifacts = [];
for (const file of await walk(outDir)) {
  const name = rel(file, outDir);
  if (name === 'beta-result.json' || name === 'BETA-RUN.md' || name === 'plan.json') continue;
  const buf = await fs.readFile(file);
  artifacts.push({ file: name, sha256: sha(buf), bytes: buf.length });
}

const totals = { PASS: 0, FAIL: 0, BLOCKED: 0 };
for (const s of subRuns) totals[s.verdict] = (totals[s.verdict] || 0) + 1;

const result = {
  schemaVersion: 1,
  capability: CAPABILITY,
  protocol: PROTOCOL,
  run,
  target: plan.target || null,
  authorization: auth,
  commit,
  dirty,
  exploratory: Boolean(exploratory),
  citable: !dirty && !exploratory,
  sandbox: {
    mode: plan.sandbox?.mode || null,
    stateDir,
    allowedHosts: [...allowedHosts],
    envPolicy: plan.sandbox?.envPolicy || 'minimal',
    appStarted: Boolean(plan.sandbox?.start?.cmd?.length),
    appLog: existsSync(appLog) ? 'app.log' : null,
    cleanup: cleanupResults,
  },
  startedAt: startedAt.toISOString(),
  finishedAt: nowStamp(),
  durationMs: Date.now() - startedAt.getTime(),
  specs: subRuns,
  totals,
  findings,
  verdict,
  exitCode,
  blocked: blockedBy,
  artifacts,
};

await fs.writeFile(path.join(outDir, 'beta-result.json'), JSON.stringify(result, null, 2));

/* ---------- P7: informe ---------- */

const specRows = subRuns.length
  ? subRuns.map((s) => `| ${s.id} | ${s.story || '-'} | ${s.acs.join(', ') || '-'} | ${s.steps} | ${s.verdict} | ${s.exitCode} | ${s.out} |`).join('\n')
  : '| — | — | — | — | — | — | — |';
const findingRows = findings.length
  ? findings.map((f) => `| ${f.id} | ${f.severity} | ${f.area} | ${f.title} | ${f.evidence} |`).join('\n')
  : '| — | — | — | sin hallazgos mecánicos | — |';
const cleanupRows = cleanupResults.length
  ? cleanupResults.map((c) => `| ${c.title} | ${c.result} | ${c.exitCode ?? '-'} | ${c.detail || ''} |`).join('\n')
  : '| — | no declarada | - | - |';
const limits = (plan.limitations || []).length
  ? plan.limitations.map((l) => `- ${l}`).join('\n')
  : '- Sin límites declarados por el plan.';

const report = `---
run: ${run}
verdict: ${verdict}
exit_code: ${exitCode}
commit: ${commit || 'n/a'}
dirty: ${dirty}
exploratory: ${Boolean(exploratory)}
citable: ${!dirty && !exploratory}
protocol: ${PROTOCOL}
capability: ${CAPABILITY}
date: ${nowStamp()}
---

# Beta run ${run} — ${verdict}

## 1. Alcance

- **Target:** ${plan.target?.project || 'n/a'} / ${plan.target?.component || 'n/a'} · ${plan.target?.baseURL || 'n/a'}
- **Alcance autorizado:** ${auth.scope || 'n/a'}
- **Commit:** ${commit || 'n/a'} · árbol ${dirty ? 'sucio' : 'limpio'}${exploratory ? ' · **exploratorio (no citable)**' : ''}
- **Protocolo:** ${PROTOCOL}

## 2. Autorización

| Elemento | Valor |
|---|---|
| ADR | ${auth.adr || 'FALTA'} |
| Firmado por | ${auth.approvedBy || 'FALTA'} |
| Fecha | ${auth.approvedAt || 'n/a'} |
| Política de datos | ${auth.dataPolicy || 'n/a'} |
| Política de red | ${auth.networkPolicy || plan.sandbox?.networkPolicy || 'n/a'} |

## 3. Sandbox

| Campo | Valor |
|---|---|
| Modo | ${plan.sandbox?.mode || 'n/a'} |
| Estado efímero | \`${stateDir}\` |
| Hosts permitidos | ${[...allowedHosts].join(', ')} |
| Entorno | ${plan.sandbox?.envPolicy || 'minimal'} |
| App arrancada | ${plan.sandbox?.start?.cmd?.length ? 'sí' : 'no'} |

## 4. Ejecución

| Spec | Story | AC | Pasos | Veredicto | Exit | Salida |
|---|---|---|---|---|---|---|
${specRows}

Totales: PASS ${totals.PASS || 0} · FAIL ${totals.FAIL || 0} · BLOCKED ${totals.BLOCKED || 0}

## 5. Hallazgos

| Id | Sev | Área | Título | Evidencia |
|---|---|---|---|---|
${findingRows}

## 6. Limpieza

| Paso | Resultado | Exit | Detalle |
|---|---|---|---|
${cleanupRows}

## 7. Límites del run

${limits}

## 8. Veredicto

**${verdict}** (exit ${exitCode})${blockedBy ? ` — ${blockedBy}` : ''}.

El veredicto es el código de salida del arnés; el modelo solo lo transcribe.
Este informe se valida con \`python3 tools/check-beta.py <run-dir>\`.
`;

await fs.writeFile(path.join(outDir, 'BETA-RUN.md'), report);

console.log(`${verdict} ${run} (exit ${exitCode}) — ${outDir}`);
if (blockedBy) console.log(`blocked: ${blockedBy}`);
process.exit(exitCode);

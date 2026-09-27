import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { resolveTool, resolveRule } from './barrel.mjs';
import { evaluateCondition } from './condition.mjs';
import { runTool } from './runner.mjs';

function interpolate(value, vars) {
  return String(value).replace(/\$\{([^}]+)\}/g, (_, name) => {
    if (!Object.prototype.hasOwnProperty.call(vars, name)) {
      throw new Error(`undefined variable "\${${name}}"`);
    }
    return String(vars[name]);
  });
}

function resolveList(over, vars) {
  const token = String(over).trim();
  const ref = /^\$\{([^}]+)\}$/.exec(token);
  const source = ref ? vars[ref[1]] : Object.prototype.hasOwnProperty.call(vars, token) ? vars[token] : token;
  if (Array.isArray(source)) return source;
  const text = String(source ?? '').replace(/^\[|\]$/g, '');
  return text.split(',').map((s) => s.trim()).filter(Boolean);
}

/**
 * Execute an IR program.
 * @param {object} program
 * @param {{ barrel:object, entries?:object, cwd?:string, timeoutMs?:number, onStep?:Function, log?:Function }} ctx
 */
export function execute(program, ctx) {
  const vars = { RESULT: '', ...(ctx.entries ?? {}) };
  const steps = [];
  const state = { stop: null };
  const log = ctx.log ?? (() => {});
  const startedAt = new Date().toISOString();
  const cwd = ctx.cwd ?? process.cwd();

  function run(body) {
    for (const stmt of body) {
      if (state.stop) return;
      exec(stmt);
      if (state.stop) return;
    }
  }

  function exec(stmt) {
    switch (stmt.kind) {
      case 'write': {
        if (stmt.target) {
          let target;
          let body;
          try {
            target = interpolate(stmt.target, vars);
            if (stmt.template) {
              const src = interpolate(stmt.template, vars);
              const srcAbs = path.isAbsolute(src) ? src : path.join(cwd, src);
              body = interpolate(readFileSync(srcAbs, 'utf8'), vars);
            } else {
              body = interpolate(stmt.content.join('\n'), vars);
            }
          } catch (error) {
            steps.push({ kind: 'write', target: stmt.target, template: stmt.template ?? null, verdict: 'FAIL', stderr: error.message });
            vars.RESULT = 'FAIL';
            log(`  write FAIL — ${error.message}`);
            return;
          }
          const abs = path.isAbsolute(target) ? target : path.join(cwd, target);
          mkdirSync(path.dirname(abs), { recursive: true });
          writeFileSync(abs, body.endsWith('\n') ? body : `${body}\n`);
          steps.push({ kind: 'write', target, template: stmt.template ?? null, verdict: 'PASS' });
          log(`  write ${target}`);
        } else {
          steps.push({ kind: 'write', type: stmt.type, bytes: stmt.content.join('\n').length, verdict: 'PASS' });
        }
        return;
      }

      case 'invoke': {
        const label = stmt.rule ? `rule ${stmt.rule}` : stmt.tool;
        let args;
        try {
          args = {};
          for (const [k, v] of Object.entries(stmt.args)) {
            if (k === 'tool' || k === 'rule') continue;
            args[k] = interpolate(v, vars);
          }
        } catch (error) {
          steps.push({ kind: 'invoke', tool: stmt.tool ?? null, rule: stmt.rule ?? null, verdict: 'FAIL', exitCode: 1, counts: { PASS: 0, FAIL: 1, WARN: 0, INFO: 0 }, stderr: error.message });
          vars.RESULT = 'FAIL';
          log(`  ${label} FAIL — ${error.message}`);
          return;
        }

        let descriptor;
        try {
          descriptor = stmt.rule
            ? resolveRule(ctx.barrel, stmt.rule)
            : resolveTool(ctx.barrel, stmt.tool);
        } catch (error) {
          steps.push({ kind: 'invoke', tool: stmt.tool ?? null, rule: stmt.rule ?? null, args, verdict: 'FAIL', exitCode: 1, counts: { PASS: 0, FAIL: 1, WARN: 0, INFO: 0 }, stderr: error.message });
          vars.RESULT = 'FAIL';
          log(`  ${label} FAIL — ${error.message}`);
          return;
        }

        const r = runTool(descriptor, args, { timeoutMs: ctx.timeoutMs });
        steps.push({
          kind: 'invoke',
          tool: r.tool,
          rule: stmt.rule ?? null,
          gate: descriptor.gate ?? null,
          args,
          runtime: r.runtime,
          exitCode: r.exitCode,
          verdict: r.verdict,
          counts: r.counts,
          durationMs: r.durationMs,
          stdout: r.stdout,
          stderr: r.stderr,
          timedOut: r.timedOut,
        });
        vars.RESULT = r.verdict;
        log(`  ${label} ${r.verdict} (exit=${r.exitCode})`);
        if (ctx.onStep) ctx.onStep(r);
        return;
      }

      case 'read': {
        const target = interpolate(stmt.target, vars);
        const abs = path.isAbsolute(target) ? target : path.join(cwd, target);
        try {
          vars.READ_RESULT = readFileSync(abs, 'utf8');
          steps.push({ kind: 'read', target, verdict: 'PASS' });
        } catch (error) {
          vars.READ_RESULT = '';
          vars.RESULT = 'FAIL';
          steps.push({ kind: 'read', target, verdict: 'FAIL', stderr: error.message });
        }
        return;
      }

      case 'if': {
        let ok = false;
        try {
          ok = evaluateCondition(stmt.condition, vars);
        } catch (error) {
          steps.push({ kind: 'if', condition: stmt.condition, verdict: 'FAIL', stderr: error.message });
          vars.RESULT = 'FAIL';
          state.stop = 'FAIL';
          log(`  IF FAIL — ${error.message}`);
          return;
        }
        run(ok ? stmt.then : stmt.else);
        return;
      }

      case 'loop': {
        const list = resolveList(stmt.over, vars);
        for (let i = 0; i < list.length && !state.stop; i += 1) {
          vars.item = list[i];
          vars.index = i;
          run(stmt.body);
        }
        return;
      }

      case 'stop':
        state.stop = stmt.verdict;
        return;

      case 'continue':
        return;

      default:
        return;
    }
  }

  run(program.body);

  const hadFail = steps.some((s) => s.verdict === 'FAIL');
  const verdict = state.stop === 'FAIL' || hadFail ? 'FAIL' : 'PASS';

  return {
    schemaVersion: 1,
    source: program.source,
    verdict,
    startedAt,
    endedAt: new Date().toISOString(),
    steps,
    stoppedBy: state.stop,
  };
}

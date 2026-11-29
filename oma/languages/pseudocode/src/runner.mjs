import { spawnSync } from 'node:child_process';
import { builtins } from './builtins.mjs';

const FINDING_RE = /^(PASS|FAIL|WARN|INFO):/;

export function countFindings(stdout) {
  const counts = { PASS: 0, FAIL: 0, WARN: 0, INFO: 0 };
  for (const line of String(stdout).split(/\r?\n/)) {
    const m = FINDING_RE.exec(line.trim());
    if (m) counts[m[1]] += 1;
  }
  return counts;
}

export function verdictFrom(exitCode, counts) {
  if (exitCode !== 0) return 'FAIL';
  if (counts.FAIL > 0) return 'FAIL';
  if (counts.WARN > 0) return 'WARN';
  return 'PASS';
}

function toArgv(entryArgs) {
  const argv = [];
  for (const [key, value] of Object.entries(entryArgs ?? {})) {
    if (key === 'tool' || key === 'rule' || key === '_positional') continue;
    argv.push(`--${key}=${value}`);
  }
  return argv;
}

/**
 * Run one tool descriptor with the given entry args.
 * @returns {{ tool, runtime, argv, exitCode, stdout, stderr, verdict, counts, durationMs, timedOut }}
 */
export function runTool(descriptor, entryArgs, { timeoutMs = 120000 } = {}) {
  const argv = toArgv(entryArgs);
  const started = Date.now();

  if (builtins[descriptor.id] && !descriptor.builtinDisabled) {
    const res = builtins[descriptor.id](argv);
    const counts = countFindings(res.stdout);
    return {
      tool: descriptor.id,
      runtime: 'builtin',
      argv,
      exitCode: res.exitCode,
      stdout: res.stdout,
      stderr: res.stderr,
      verdict: verdictFrom(res.exitCode, counts),
      counts,
      durationMs: Date.now() - started,
      timedOut: false,
    };
  }

  const command = descriptor.command;
  const args = descriptor.runtime === 'ts-node'
    ? ['ts-node', descriptor.script, ...descriptor.args, ...argv]
    : [descriptor.script, ...descriptor.args, ...argv];

  const result = spawnSync(command, args, {
    encoding: 'utf8',
    timeout: timeoutMs,
    maxBuffer: 16 * 1024 * 1024,
  });

  const timedOut = result.error?.code === 'ETIMEDOUT' || result.signal === 'SIGTERM';
  const stdout = result.stdout ?? '';
  const stderr = (result.stderr ?? '') + (result.error && !timedOut ? `${result.error.message}\n` : '');
  const exitCode = timedOut ? 124 : result.status ?? 1;
  const counts = countFindings(stdout);

  return {
    tool: descriptor.id,
    runtime: descriptor.runtime,
    argv: [`${command}`, ...args],
    exitCode,
    stdout,
    stderr,
    verdict: verdictFrom(exitCode, counts),
    counts,
    durationMs: Date.now() - started,
    timedOut,
  };
}

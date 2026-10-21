#!/usr/bin/env ts-node
/**
 * lib: tsgen — shared deterministic helpers for nestjs-akuri-swagger tools.
 * en: Shared helpers for the deterministic swagger-audit tools. Tools are
 *     TypeScript (same runtime as the oma-module check tools) and either probe a
 *     live backend (HTTP) or parse an OpenAPI document.
 * es: Helpers compartidos de los tools deterministas de auditoría de swagger.
 * USAGE: imported by each check-*.ts — never run directly.
 */
import * as fs from 'fs';
import * as http from 'http';
import * as path from 'path';

export const arg = (argv: string[], key: string): string | undefined => {
  const prefix = `--${key}=`;
  const a = argv.find(v => v.startsWith(prefix));
  if (a) return a.slice(prefix.length);
  const i = argv.indexOf(`--${key}`);
  if (i >= 0 && i + 1 < argv.length) return argv[i + 1];
  return undefined;
};

export const hasFlag = (argv: string[], key: string): boolean => argv.includes(`--${key}`);

export const finish = (ok: boolean, extra?: string): void => {
  if (extra) console.log(extra);
  process.exit(ok ? 0 : 1);
};

/** Validates a CLI value is a UUID (dash-delimited 8-4-4-4-12 hex). */
export const isUuid = (s: string): boolean =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s);

const REQ_TIMEOUT = 60000;

/** Classic http.request wrapper: performs one request and resolves the body. */
function requestOnce(
  opts: http.RequestOptions,
  body?: string,
  timeoutMs = REQ_TIMEOUT,
): Promise<{ status: number; body: string }> {
  return new Promise((resolve, reject) => {
    const req = http.request(opts, (res) => {
      const chunks: string[] = [];
      res.on('data', (chunk: Buffer) => chunks.push(chunk.toString('utf8')));
      res.on('end', () => resolve({ status: res.statusCode, body: chunks.join('') }));
    });
    req.on('error', reject);
    req.setTimeout?.(timeoutMs);
    if (body) req.write(body);
    req.end();
  });
}

function urlOf(url: string): URL {
  return new URL(url);
}

/** GET a URL with a timeout. Returns { status, body } or throws on network error. */
export function httpGet(url: string, timeoutMs = 10000): Promise<{ status: number; body: string }> {
  const u = urlOf(url);
  const opts: http.RequestOptions = {
    hostname: u.hostname,
    port: u.port || 80,
    path: u.pathname + u.search,
    method: 'GET',
    headers: { accept: 'application/json' },
  };
  return requestOnce(opts, undefined, timeoutMs);
}

/** Probes a path with an HTTP verb. POST/PUT/PATCH/DELETE send '{}'. */
export function httpProbe(
  url: string,
  verb: string,
  timeoutMs = 8000,
): Promise<{ status: number; body: string }> {
  const u = urlOf(url);
  const method = verb.toUpperCase();
  const isBody = method !== 'GET' && method !== 'HEAD';
  const headers: Record<string, string> = {};
  if (isBody) headers['content-type'] = 'application/json';
  const opts: http.RequestOptions = {
    hostname: u.hostname,
    port: u.port || 80,
    path: u.pathname + u.search,
    method,
    headers,
  };
  return requestOnce(opts, isBody ? '{}' : undefined, timeoutMs);
}

/** Normalizes a path segment for comparison: /:id -> /{id}, strip trailing slash. */
export const normalizePath = (p: string): string => {
  const s = p.replace(/\/+$/, '');
  return s.replace(/:([A-Za-z0-9_]+)/g, '{$1}');
};

/** Loads an OpenAPI document (path or URL). Returns the parsed object or throws. */
export async function loadOpenApi(ref: string, timeoutMs = 10000): Promise<{ doc: any; from: string }> {
  if (/^https?:\/\//.test(ref)) {
    const r = await httpGet(ref, timeoutMs);
    if (r.status !== 200) throw new Error(`OpenAPI endpoint returned HTTP ${r.status}`);
    return { doc: JSON.parse(r.body), from: ref };
  }
  if (!fs.existsSync(ref)) throw new Error(`OpenAPI file not found: ${ref}`);
  return { doc: JSON.parse(fs.readFileSync(ref, 'utf8')), from: ref };
}

/** Lists HTTP verbs of an OpenAPI path (get/post/put/patch/delete). */
export const verbsOf = (pathItem: any): string[] =>
  ['get', 'post', 'put', 'patch', 'delete'].filter(v => typeof pathItem?.[v] === 'object');

/** Replaces {param} placeholders with a value. */
export const fillParams = (p: string, value: string): string => p.replace(/\{[^}]+\}/g, value);

export const ensureDir = (dir: string): void => {
  fs.mkdirSync(dir, { recursive: true });
};

export const writeFile = (file: string, content: string): void => {
  ensureDir(path.dirname(file));
  fs.writeFileSync(file, content, 'utf8');
};
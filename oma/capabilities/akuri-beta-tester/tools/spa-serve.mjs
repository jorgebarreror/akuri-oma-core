#!/usr/bin/env node
/**
 * spa-serve.mjs — servidor estático mínimo para sandboxes de beta testing.
 *
 *   node tools/spa-serve.mjs <dir> <port>
 *
 * Sirve un build SPA ya construido: archivos reales si existen, `index.html`
 * como fallback de rutas profundas. Escucha solo en 127.0.0.1 y no escribe en
 * disco. Sin dependencias: el sandbox no necesita red ni paquetes nuevos.
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const [dirArg, portArg] = process.argv.slice(2);
if (!dirArg || !portArg) {
  console.error('usage: node tools/spa-serve.mjs <dir> <port>');
  process.exit(2);
}

const ROOT = path.resolve(dirArg);
const PORT = Number(portArg);
const HOST = '127.0.0.1';
const INDEX = path.join(ROOT, 'index.html');
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.ico': 'image/x-icon',
  '.map': 'application/json; charset=utf-8',
};

if (!fs.existsSync(INDEX)) {
  console.error(`spa-serve: falta ${INDEX}`);
  process.exit(2);
}

function send(res, status, body, type = 'text/plain; charset=utf-8') {
  res.writeHead(status, { 'content-type': type, 'cache-control': 'no-store' });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, `http://${HOST}`).pathname);
  if (pathname === '/favicon.ico') return send(res, 204, '');

  const candidate = path.normalize(path.join(ROOT, pathname));
  if (!candidate.startsWith(ROOT + path.sep) && candidate !== ROOT) {
    return send(res, 403, 'forbidden');
  }

  let file = candidate;
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');

  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
    // Una ruta con extensión es un asset: 404 real. Una ruta limpia es SPA: index.html.
    if (path.extname(pathname)) return send(res, 404, 'not found');
    file = INDEX;
  }

  const type = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
  res.writeHead(200, { 'content-type': type, 'cache-control': 'no-store' });
  fs.createReadStream(file).pipe(res);
});

server.listen(PORT, HOST, () => {
  console.log(`spa-serve: ${ROOT} en http://${HOST}:${PORT}`);
});

for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}

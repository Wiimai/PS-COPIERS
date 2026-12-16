import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve, join, extname } from 'node:path';
import { gzipSync } from 'node:zlib';
import { optimize } from 'svgo';

// Verifica el contrato utilizado por SVGO tras actualizar css-what por seguridad.
// Los SVG originales se leen, pero nunca se sobrescriben.
const selectorFixture = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><style>.mark > rect:first-child { fill: #b88af5; }</style><g class="mark"><rect width="20" height="20"/></g></svg>';
assert.match(optimize(selectorFixture).data, /#b88af5/);
for (const name of ['logo-horizontal.svg', 'logo-icon.svg']) {
  const original = await readFile(resolve('assets/brand/originals', name), 'utf8');
  assert.match(optimize(original).data, /^<svg\b/, `SVGO incompatible con ${name}`);
}

// Presupuestos de transferencia, no de instalación de node_modules.
const limits = { '.js': 25 * 1024, '.css': 15 * 1024 };
const totals = { '.js': 0, '.css': 0 };
const root = resolve('dist');

async function walk(directory) {
  const files = [];
  for (const name of await readdir(directory)) {
    const path = join(directory, name);
    if ((await stat(path)).isDirectory()) files.push(...await walk(path));
    else files.push(path);
  }
  return files;
}

const files = await walk(root);
const pages = files.filter((file) => extname(file) === '.html');
assert.ok(pages.length >= 3, 'Deben generarse inicio, servicios y 404.');

for (const file of files) {
  const extension = extname(file);
  if (extension in totals) totals[extension] += gzipSync(await readFile(file)).length;
  assert.notEqual(extension, '.map', 'No publicar mapas de código fuente.');
}

for (const page of pages) {
  const html = await readFile(page, 'utf8');
  assert.match(html, /<h1[\s>]/, `El contenido debe estar prerenderizado: ${page}`);
  assert.match(html, /http-equiv="Content-Security-Policy"/, `Falta CSP en ${page}`);
  assert.doesNotMatch(html, /unsafe-inline|unsafe-eval/, `CSP permisiva en ${page}`);
  // Toda ejecución debe venir de módulos propios; evita romper la CSP al crecer.
  for (const script of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    assert.match(script[1], /\bsrc="\/_astro\//, `Script ejecutable inline o externo en ${page}`);
    assert.equal(script[2].trim(), '', `Script inline en ${page}`);
  }
}

for (const [extension, bytes] of Object.entries(totals)) {
  assert.ok(bytes <= limits[extension], `${extension}: ${bytes} bytes gzip exceden ${limits[extension]}`);
  console.log(`${extension}: ${(bytes / 1024).toFixed(2)} KiB gzip / ${limits[extension] / 1024} KiB permitidos`);
}

const headers = await readFile(join(root, '_headers'), 'utf8');
assert.match(headers, /frame-ancestors 'none'/);
assert.match(headers, /X-Content-Type-Options: nosniff/);
assert.match(headers, /immutable/);
console.log(`${pages.length} páginas estáticas: contenido, CSP y presupuestos verificados.`);

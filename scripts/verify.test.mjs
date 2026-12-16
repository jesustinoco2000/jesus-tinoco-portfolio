/** Behavioral fixtures for portable links, semantic structure and publication constraints. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { verifyBuild, resolveLocalReference } from './verify.mjs';

async function fixture(t, extra = '') {
  const root = await mkdtemp(path.join(tmpdir(), 'portfolio-verify-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeFile(path.join(root, 'index.html'), '<html lang="es"><a href="./es/">ES</a></html>');
  for (const lang of ['es', 'en', 'de']) {
    await mkdir(path.join(root, lang));
    await writeFile(
      path.join(root, lang, 'index.html'),
      `<html lang="${lang}"><head><title>Profile</title><meta name="description" content="Portfolio"></head><body><main id="main"><h1>Profile</h1><a href="../en/#main">English</a>${lang === 'es' ? extra : ''}</main></body></html>`,
    );
  }
  return root;
}

test('accepts relative language links and fragments within a portable build', async (t) => {
  assert.deepEqual((await verifyBuild(await fixture(t))).errors, []);
});

test('reports broken files and missing anchors rather than passing publication', async (t) => {
  const result = await verifyBuild(
    await fixture(t, '<a href="missing.html">Broken</a><a href="../de/#absent">Missing anchor</a>'),
  );
  assert.ok(result.errors.some((error) => error.includes('missing target missing.html')));
  assert.ok(result.errors.some((error) => error.includes('missing anchor ../de/#absent')));
});

test('rejects incorrect language metadata', async (t) => {
  const root = await fixture(t);
  await writeFile(
    path.join(root, 'de', 'index.html'),
    '<html lang="en"><title>Wrong</title><main><h1>Wrong</h1></main></html>',
  );
  assert.ok(
    (await verifyBuild(root)).errors.some((error) => error.includes('expected html lang="de"')),
  );
});

test('cannot escape a build using encoded parent segments', () => {
  const root = path.resolve('fixture');
  assert.throws(
    () =>
      resolveLocalReference(root, path.join(root, 'es', 'index.html'), '%2e%2e/%2e%2e/private.txt'),
    /leaves build/,
  );
  assert.equal(
    resolveLocalReference(root, path.join(root, 'es', 'index.html'), 'https://example.com/'),
    null,
  );
});

test('rejects remote scripts and missing image alternatives', async (t) => {
  const result = await verifyBuild(
    await fixture(
      t,
      '<script src="https://example.com/app.js"></script><img src="https://example.com/image.jpg">',
    ),
  );
  assert.ok(result.errors.some((error) => error.includes('remote script')));
  assert.ok(result.errors.some((error) => error.includes('missing alt')));
});

test('budget includes HTML and local assets, but excludes photos', async (t) => {
  const root = await fixture(t);
  await writeFile(path.join(root, 'photo.jpg'), Buffer.alloc(200000));
  assert.deepEqual((await verifyBuild(root)).errors, []);
  await writeFile(path.join(root, 'app.js'), Buffer.alloc(160000));
  assert.ok((await verifyBuild(root)).errors.some((error) => error.includes('budget exceeded')));
});

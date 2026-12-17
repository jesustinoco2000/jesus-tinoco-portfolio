/** Compile complete HTML per language; the website works without JavaScript. */
import { readFile, mkdir, writeFile, copyFile } from 'node:fs/promises';
import { content } from './content.mjs';
import { renderPage } from './template.mjs';
import { renderCaseStudy } from './case-study.mjs';
const profile = JSON.parse(await readFile(new URL('./profile.json', import.meta.url), 'utf8'));
const goals = JSON.parse(await readFile(new URL('./goals.json', import.meta.url), 'utf8'));
const media = JSON.parse(await readFile(new URL('./project-media.json', import.meta.url), 'utf8'));
const output = new URL('./dist/', import.meta.url);
await mkdir(new URL('assets/', output), { recursive: true });
for (const file of [
  'style.css',
  'interactions.js',
  'signal.svg',
  'case-study.css',
  'case.js',
  'progress.css',
])
  await copyFile(new URL(file, import.meta.url), new URL(`assets/${file}`, output));
for (const [locale, copy] of Object.entries(content)) {
  await mkdir(new URL(`${locale}/`, output), { recursive: true });
  await writeFile(
    new URL(`${locale}/index.html`, output),
    renderPage(locale, copy, profile, goals),
  );
  await mkdir(new URL(`${locale}/projects/pistachio/`, output), { recursive: true });
  await writeFile(
    new URL(`${locale}/projects/pistachio/index.html`, output),
    renderCaseStudy(locale, profile, media),
  );
}
await writeFile(
  new URL('index.html', output),
  '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0;url=./es/"><title>Jesús Tinoco</title></head><body><a href="./es/">Español</a> · <a href="./en/">English</a> · <a href="./de/">Deutsch</a></body></html>',
);
console.log('Built portfolio: es, en, de.');

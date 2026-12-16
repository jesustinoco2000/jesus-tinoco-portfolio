/**
 * Static build checks for the portfolio. No network requests or dependencies.
 * These checks cover structure and local references, not a browser accessibility audit.
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PHOTO_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif']);
const BYTE_BUDGET = 150 * 1024;

/** Resolve a local URL without allowing it to leave the generated website. */
export function resolveLocalReference(root, source, reference) {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(reference)) return null;
  const hashAt = reference.indexOf('#');
  const fragment = hashAt < 0 ? '' : decodeURIComponent(reference.slice(hashAt + 1));
  const pathname = decodeURIComponent(reference.split(/[?#]/, 1)[0]);
  if (pathname.includes('\\') || pathname.includes('\0')) throw new Error('Invalid local URL');
  const target = pathname
    ? path.resolve(
        pathname.startsWith('/') ? root : path.dirname(source),
        pathname.replace(/^\/+/, ''),
      )
    : source;
  const relative = path.relative(root, target);
  if (relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative))
    throw new Error('Reference leaves build directory');
  return { target, fragment };
}

// Small HTML start-tag scanner: respects quoted > characters and ignores raw script/style text.
function parseTags(html) {
  const tags = [];
  const stripped = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/(<(?:script|style)\b[^>]*>)[\s\S]*?(<\/(?:script|style)\s*>)/gi, '$1$2');
  const pattern = /<([a-z][\w:-]*)\b((?:[^>"']|"[^"]*"|'[^']*')*)>/gi;
  for (const match of stripped.matchAll(pattern)) {
    const attrs = {};
    for (const attr of match[2].matchAll(
      /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g,
    )) {
      attrs[attr[1].toLowerCase()] = (attr[2] ?? attr[3] ?? attr[4] ?? '').replace(/&amp;/g, '&');
    }
    tags.push({ name: match[1].toLowerCase(), attrs });
  }
  return tags;
}

async function walk(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isSymbolicLink())
      throw new Error(`Symlinks are not supported in build: ${entry.name}`);
    if (entry.isDirectory()) files.push(...(await walk(filename)));
    else if (entry.isFile()) files.push(filename);
  }
  return files;
}

/** Return actionable failures; a successful result is deliberately not called an audit. */
export async function verifyBuild(directory, { budgetBytes = BYTE_BUDGET } = {}) {
  const root = path.resolve(directory);
  const files = await walk(root);
  const errors = [];
  const documents = new Map();
  const label = (filename) => path.relative(root, filename).split(path.sep).join('/');
  for (const filename of files.filter((file) => file.endsWith('.html'))) {
    const html = await readFile(filename, 'utf8');
    const tags = parseTags(html);
    const ids = tags.filter((tag) => 'id' in tag.attrs).map((tag) => tag.attrs.id);
    if (ids.length !== new Set(ids).size) errors.push(`${label(filename)}: duplicate IDs`);
    documents.set(filename, { html, tags, ids: new Set(ids) });
  }

  for (const language of ['es', 'en', 'de']) {
    const filename = path.join(root, language, 'index.html');
    const doc = documents.get(filename);
    if (!doc) {
      errors.push(`${language}/index.html: missing language page`);
      continue;
    }
    if (doc.tags.find((tag) => tag.name === 'html')?.attrs.lang !== language)
      errors.push(`${label(filename)}: expected html lang="${language}"`);
    if (doc.tags.filter((tag) => tag.name === 'h1').length !== 1)
      errors.push(`${label(filename)}: expected exactly one h1`);
    if (doc.tags.filter((tag) => tag.name === 'main').length !== 1)
      errors.push(`${label(filename)}: expected exactly one main landmark`);
    if (!doc.tags.some((tag) => tag.name === 'title'))
      errors.push(`${label(filename)}: missing title`);
    if (
      !doc.tags.some(
        (tag) => tag.name === 'meta' && tag.attrs.name === 'description' && tag.attrs.content,
      )
    )
      errors.push(`${label(filename)}: missing description`);
    for (const image of doc.tags.filter((tag) => tag.name === 'img')) {
      if (!('alt' in image.attrs)) errors.push(`${label(filename)}: image missing alt attribute`);
    }
  }
  if (!documents.has(path.join(root, 'index.html'))) errors.push('index.html: missing entry page');

  async function checkReference(source, reference) {
    try {
      const local = resolveLocalReference(root, source, reference);
      if (!local) return;
      let target = local.target;
      try {
        if ((await stat(target)).isDirectory()) target = path.join(target, 'index.html');
      } catch {
        errors.push(`${label(source)}: missing target ${reference}`);
        return;
      }
      if (!files.includes(target)) {
        errors.push(`${label(source)}: missing target ${reference}`);
        return;
      }
      if (local.fragment && documents.has(target) && !documents.get(target).ids.has(local.fragment))
        errors.push(`${label(source)}: missing anchor ${reference}`);
    } catch (error) {
      errors.push(`${label(source)}: ${reference}: ${error.message}`);
    }
  }

  for (const [filename, doc] of documents) {
    for (const tag of doc.tags) {
      if (tag.name === 'base')
        errors.push(`${label(filename)}: base URLs are unsupported; use portable relative links`);
      if (
        tag.name === 'script' &&
        tag.attrs.src &&
        /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(tag.attrs.src)
      )
        errors.push(`${label(filename)}: remote script is not allowed`);
      for (const attr of ['href', 'src', 'poster']) {
        if (tag.attrs[attr]) await checkReference(filename, tag.attrs[attr]);
      }
    }
  }
  for (const filename of files.filter((file) => file.endsWith('.css'))) {
    const css = await readFile(filename, 'utf8');
    for (const match of css.matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)/g))
      await checkReference(filename, match[1]);
  }
  let bytes = 0;
  for (const filename of files) {
    if (!PHOTO_EXTENSIONS.has(path.extname(filename).toLowerCase()))
      bytes += (await stat(filename)).size;
  }
  if (bytes > budgetBytes)
    errors.push(
      `Build budget exceeded: ${bytes} bytes > ${budgetBytes} bytes, excluding raster images`,
    );
  return { errors, htmlPages: documents.size, bytesExcludingPhotos: bytes, budgetBytes };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const directory = process.argv[2] ?? fileURLToPath(new URL('../site/dist', import.meta.url));
  try {
    const result = await verifyBuild(directory);
    for (const error of result.errors) console.error(`FAIL ${error}`);
    console.log(
      `${result.htmlPages} HTML pages; ${result.bytesExcludingPhotos}/${result.budgetBytes} bytes excluding raster images; ${result.errors.length} failures.`,
    );
    process.exitCode = result.errors.length ? 1 : 0;
  } catch (error) {
    console.error(`FAIL ${error.message}`);
    process.exitCode = 1;
  }
}

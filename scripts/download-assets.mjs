#!/usr/bin/env node
/**
 * Asset bootstrapper for Solo Leveling: ARISE.
 *
 * Copyrighted Solo Leveling art cannot be legally bundled, so this script:
 *   1. Creates the /public asset folder structure.
 *   2. Reads src/data/assets.json (the manifest of every asset the UI expects).
 *   3. Writes an on-brand SVG placeholder next to every expected image path so
 *      designers can see what goes where.
 *   4. Optionally downloads real media from a sources map you provide with
 *      `--fetch` (fill in scripts/asset-sources.json first).
 *
 * Usage:
 *   node scripts/download-assets.mjs           # scaffold folders + placeholders
 *   node scripts/download-assets.mjs --fetch   # also download from asset-sources.json
 */
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const publicDir = join(root, 'public');
const shouldFetch = process.argv.includes('--fetch');

const FOLDERS = ['images', 'videos', 'icons', 'backgrounds'];

const color = (s, c) => `\x1b[${c}m${s}\x1b[0m`;

async function ensureDir(p) {
  if (!existsSync(p)) await mkdir(p, { recursive: true });
}

function placeholderSvg(label, fill = '#3B82F6', accent = '#7C3AED') {
  const initials = label.split(/[\s/_-]+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? '').join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">
  <defs><radialGradient id="g" cx="50%" cy="38%" r="75%">
    <stop offset="0%" stop-color="${fill}" stop-opacity="0.55"/>
    <stop offset="45%" stop-color="${accent}" stop-opacity="0.28"/>
    <stop offset="100%" stop-color="#0A0A0A"/></radialGradient></defs>
  <rect width="800" height="1000" fill="#0A0A0A"/><rect width="800" height="1000" fill="url(#g)"/>
  <circle cx="400" cy="380" r="200" fill="none" stroke="${accent}" stroke-width="2" opacity="0.5"/>
  <text x="400" y="415" font-family="sans-serif" font-size="150" font-weight="800" fill="#F8FAFC" text-anchor="middle" opacity="0.9">${initials}</text>
  <text x="400" y="640" font-family="sans-serif" font-size="30" letter-spacing="6" fill="#F8FAFC" text-anchor="middle" opacity="0.6">${label.toUpperCase()}</text>
  <text x="400" y="695" font-family="sans-serif" font-size="18" letter-spacing="3" fill="${accent}" text-anchor="middle" opacity="0.7">PLACEHOLDER — REPLACE ME</text>
</svg>`;
}

async function fetchTo(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await ensureDir(dirname(dest));
  await writeFile(dest, buf);
}

async function main() {
  console.log(color('\n⚔  Solo Leveling — Asset Bootstrapper\n', '36'));

  await ensureDir(publicDir);
  for (const f of FOLDERS) await ensureDir(join(publicDir, f));
  console.log(color('✓ Folder structure ready:', '32'), FOLDERS.map((f) => `public/${f}`).join(', '));

  const manifest = JSON.parse(await readFile(join(root, 'src/data/assets.json'), 'utf8'));
  const images = manifest.images.filter((i) => !i.path.includes('*'));

  let placeholders = 0;
  for (const img of images) {
    const target = join(publicDir, img.path.replace(/^\//, ''));
    const svgPath = target.replace(/\.[a-z0-9]+$/i, '.placeholder.svg');
    await ensureDir(dirname(target));
    await writeFile(svgPath, placeholderSvg(img.role, img.placeholderColor));
    placeholders++;
  }
  console.log(color(`✓ Wrote ${placeholders} SVG placeholders`, '32'), '(look for *.placeholder.svg next to each expected asset)');

  if (shouldFetch) {
    const sourcesPath = join(root, 'scripts/asset-sources.json');
    if (!existsSync(sourcesPath)) {
      console.log(color('! --fetch skipped:', '33'), 'create scripts/asset-sources.json first ({ "/images/...": "https://..." }).');
    } else {
      const sources = JSON.parse(await readFile(sourcesPath, 'utf8'));
      for (const [path, url] of Object.entries(sources)) {
        try {
          await fetchTo(url, join(publicDir, path.replace(/^\//, '')));
          console.log(color('  ↓', '32'), path);
        } catch (e) {
          console.log(color('  ✗', '31'), path, '-', e.message);
        }
      }
    }
  }

  console.log(color('\nDone. See public/ASSETS.md for legal sources & how to replace placeholders.\n', '36'));
}

main().catch((e) => {
  console.error(color('Asset bootstrap failed:', '31'), e);
  process.exit(1);
});

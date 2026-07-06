#!/usr/bin/env node
/**
 * Downloads real, royalty-free media (Pexels License — free to use, modify &
 * bundle, no attribution required) for every image/video slot in the site.
 *
 * Copyrighted Solo Leveling art can't be redistributed, so these are
 * thematically-matched cinematic assets (dark energy, warriors, portals,
 * dragons, neon, smoke). Swap any file later — paths stay the same.
 *
 *   node scripts/fetch-media.mjs
 */
import { writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36';

// ---- themed Pexels photo-ID pools ------------------------------------------
const POOLS = {
  men: [20060078, 11032536, 4389339, 4150258, 20060079, 4362515, 5402674, 1737405, 2523473, 6173319, 2058650],
  women: [31595403, 33641969, 9938936, 7599706, 15526286, 18039107, 13076498],
  knights: [20548095, 9337516, 29189099, 7229896, 10364577, 19249701, 21815184, 20893097, 19249878, 5030528],
  neon: [13075917, 19778366, 4618116, 35579528, 10540135, 11054222, 5929714, 35049458, 35120674, 18441150, 34940754, 13710064, 6025468, 273682],
  dragon: [7700740, 12650746, 14746161, 37535284, 8723764, 37572312, 28571818, 139641, 9891031, 8846839],
  weapons: [28849790, 38386098, 11937138, 7540069, 11937140, 11940334, 15832916, 16603817, 16902318, 12975091],
  smoke: [30390894, 10084610, 1480689, 9266927, 16380858, 1047319, 17450458, 13919061, 3785186, 333850, 5697198, 5917800, 4184662, 6951885],
};
const MASTER = Object.values(POOLS).flat();
const cursors = Object.fromEntries(Object.keys(POOLS).map((k) => [k, 0]));
const used = new Set();

function take(pool) {
  const arr = POOLS[pool];
  while (cursors[pool] < arr.length) {
    const id = arr[cursors[pool]++];
    if (!used.has(id)) { used.add(id); return id; }
  }
  // fallback: any unused id
  for (const id of MASTER) if (!used.has(id)) { used.add(id); return id; }
  return arr[0];
}

const photo = (id, w, h) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;
const P43 = [1000, 750]; const P34 = [820, 1094]; const P45 = [960, 1200];
const SQ = [820, 820]; const W16 = [1280, 720]; const OG = [1200, 630];

// ---- slot definitions (out path -> source) ---------------------------------
const jobs = [];
const img = (out, pool, [w, h]) => jobs.push({ out: `images/${out}`, url: photo(take(pool), w, h) });

// characters
for (const [id, imgPool] of [['sung-jin-woo', 'men'], ['go-gun-hee', 'men'], ['yoo-jin-ho', 'men'], ['choi-jong-in', 'men'], ['cha-hae-in', 'women']]) {
  img(`characters/${id}.jpg`, imgPool, P34);
  img(`characters/${id}-portrait.jpg`, imgPool, P45);
}
// shadows
[['igris', 'knights'], ['beru', 'smoke'], ['iron', 'knights'], ['tank', 'smoke'], ['bellion', 'knights'], ['greed', 'smoke']]
  .forEach(([id, p]) => img(`shadows/${id}.jpg`, p, SQ));
// monarchs
[['ashborn', 'smoke'], ['antares', 'dragon'], ['baran', 'dragon'], ['querehsha', 'dragon'], ['sillad', 'neon'], ['legia', 'dragon'], ['rakan', 'knights'], ['yogumunt', 'dragon']]
  .forEach(([id, p]) => img(`monarchs/${id}.jpg`, p, P43));
// weapons
['kasakas-venom-fang', 'knight-killer', 'demon-kings-daggers', 'baruka-dagger', 'orb-of-avarice', 'duty-blade', 'demon-monarchs-lance']
  .forEach((id) => img(`weapons/${id}.jpg`, 'weapons', P43));
// gallery (matches w/h ratios in gallery.json)
[['awakening', 'neon', P34], ['shadow-monarch', 'smoke', P43], ['igris', 'knights', P34], ['jeju', 'neon', P43], ['cha-hae-in', 'women', P34], ['red-gate', 'neon', P43], ['beru', 'smoke', P34], ['army', 'knights', P43], ['antares', 'dragon', P34], ['system', 'neon', P43], ['double-dungeon', 'smoke', P34], ['sovereign', 'dragon', P43]]
  .forEach(([id, p, ar]) => img(`gallery/${id}.jpg`, p, ar));
// episodes
['s1e1', 's1e2', 's1e3', 's1e4', 's1e5', 's1e6', 's2e1', 's2e2', 's2e3', 's2e4']
  .forEach((id, i) => img(`episodes/${id}.jpg`, ['neon', 'smoke', 'knights'][i % 3], W16));
// trailers
[['teaser', 'dragon'], ['main', 'knights'], ['s2', 'smoke'], ['cha', 'women']].forEach(([id, p]) => img(`trailers/${id}.jpg`, p, W16));
// news
[['premiere', 'neon'], ['season2', 'knights'], ['game', 'neon'], ['awards', 'smoke'], ['music', 'neon'], ['event', 'dragon']]
  .forEach(([id, p]) => img(`news/${id}.jpg`, p, W16));
// social cover
jobs.push({ out: `backgrounds/og-cover.jpg`, url: photo(take('neon'), ...OG) });

// videos (dark energy loop for hero + ambient portal for story)
const VIDEOS = [
  { out: 'videos/hero.mp4', id: 30133176 },
  { out: 'videos/portal.mp4', id: 35044924 },
];

// ---- runner ----------------------------------------------------------------
async function download(url, out) {
  const dest = join(pub, out);
  await mkdir(dirname(dest), { recursive: true });
  const res = await fetch(url, { headers: { 'User-Agent': UA, Referer: 'https://www.pexels.com/' }, redirect: 'follow' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(dest, buf);
  return buf.length;
}

async function pool(items, worker, concurrency = 6) {
  const q = [...items];
  let ok = 0, fail = 0, bytes = 0;
  await Promise.all(Array.from({ length: concurrency }, async () => {
    while (q.length) {
      const item = q.shift();
      try { bytes += await worker(item); ok++; process.stdout.write('.'); }
      catch (e) { fail++; process.stdout.write('x'); console.error(`\n  ✗ ${item.out}: ${e.message}`); }
    }
  }));
  return { ok, fail, bytes };
}

async function main() {
  console.log(`\n⚔  Fetching ${jobs.length} images + ${VIDEOS.length} videos from Pexels…\n`);
  const imgRes = await pool(jobs, (j) => download(j.url, j.out));
  console.log(`\n\nImages: ${imgRes.ok} ok, ${imgRes.fail} failed — ${(imgRes.bytes / 1e6).toFixed(1)} MB`);

  console.log('\nVideos (larger, please wait)…');
  const vidRes = await pool(VIDEOS, (v) => download(`https://www.pexels.com/download/video/${v.id}/`, v.out), 2);
  console.log(`\nVideos: ${vidRes.ok} ok, ${vidRes.fail} failed — ${(vidRes.bytes / 1e6).toFixed(1)} MB`);

  console.log('\n✓ Done. Media saved under public/images and public/videos.\n');
}

main().catch((e) => { console.error(e); process.exit(1); });

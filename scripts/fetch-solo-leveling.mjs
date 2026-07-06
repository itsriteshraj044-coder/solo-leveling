#!/usr/bin/env node
/**
 * Downloads REAL Solo Leveling anime artwork for every image slot on the site,
 * pulled from the Solo Leveling Fandom wiki (static.wikia.nocookie.net).
 *
 * These are the actual anime characters (Sung Jinwoo, Cha Hae-In, Igris, Beru,
 * Antares, the Monarchs, weapons, key visuals) instead of stock photos.
 *
 * NOTE: Solo Leveling art is copyrighted (© Chugong / D&C Media / A-1 Pictures).
 * Fine for a personal/fan/demo build; do not use commercially.
 *
 *   node scripts/fetch-solo-leveling.mjs
 */
import { writeFile, mkdir } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');
const API = 'https://solo-leveling.fandom.com/api.php';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36';

// ---- slot -> real Fandom File title -----------------------------------------
// out path (under public/) : "File:Title" on solo-leveling.fandom.com
const MAP = {
  // characters (main + portrait)
  'images/characters/sung-jin-woo.jpg':          'Sung Jinwoo Anime.png',
  'images/characters/sung-jin-woo-portrait.jpg': 'Sung Jinwoo Anime Portrait.png',
  'images/characters/cha-hae-in.jpg':            'Cha Hae-In Anime.png',
  'images/characters/cha-hae-in-portrait.jpg':   'Cha Hae-In (Hunter) Anime Alt.png',
  'images/characters/go-gun-hee.jpg':            'Go Gunhee Anime.png',
  'images/characters/go-gun-hee-portrait.jpg':   'Go Gunhee Anime Portrait.png',
  'images/characters/yoo-jin-ho.jpg':            'Yoo Jinho (Anime).png',
  'images/characters/yoo-jin-ho-portrait.jpg':   'Yoo Jinho Anime.png',
  'images/characters/choi-jong-in.jpg':          'Choi Jong-In (Hunter) Anime.png',
  'images/characters/choi-jong-in-portrait.jpg': 'Choi Jong-In Anime.png',

  // shadows
  'images/shadows/igris.jpg':   'Igris Anime3.jpg',
  'images/shadows/beru.jpg':    'Beru Anime1.png',
  'images/shadows/iron.jpg':    'Iron 3.jpeg',
  'images/shadows/tank.jpg':    'Tank Anime2.jpg',
  'images/shadows/bellion.jpg': 'Bellion Vs Beru.jpeg',
  'images/shadows/greed.jpg':   'Greed gauntlet.jpg',

  // monarchs
  'images/monarchs/ashborn.jpg':   'Ashborn2.jpg',
  'images/monarchs/antares.jpg':   'Antares1.jpg',
  'images/monarchs/baran.jpg':     'Baran1.jpg',
  'images/monarchs/querehsha.jpg': 'Querehsha1.jpg',
  'images/monarchs/sillad.jpg':    'Sillad - S2 Episode 13.png',
  'images/monarchs/legia.jpg':     'Legia8.jpg',
  'images/monarchs/rakan.jpg':     'Rakan - S2 Episode 13.png',
  'images/monarchs/yogumunt.jpg':  'Yogumunt3.jpg',

  // weapons
  'images/weapons/kasakas-venom-fang.jpg':   "Kasaka's venom fang.png",
  'images/weapons/knight-killer.jpg':        'Knight Killer.png',
  'images/weapons/demon-kings-daggers.jpg':  "Demon King's Dagger.PNG",
  'images/weapons/baruka-dagger.jpg':        "Baruka's Dagger.png",
  'images/weapons/orb-of-avarice.jpg':       'Orb of Avarice.png',
  'images/weapons/duty-blade.jpg':           'Cha Hae-In anime sample1.jpg',
  'images/weapons/demon-monarchs-lance.jpg': "Antares' Fangs.webp",

  // gallery
  'images/gallery/awakening.jpg':      'Double Dungeon 1.png',
  'images/gallery/shadow-monarch.jpg': 'Jinwoo78.jpg',
  'images/gallery/igris.jpg':          'Igris22.jpeg',
  'images/gallery/jeju.jpg':           'Jeju Island Arc.png',
  'images/gallery/cha-hae-in.jpg':     'Cha Hae-In anime sample1.jpg',
  'images/gallery/red-gate.jpg':       'Red Gate.png',
  'images/gallery/beru.jpg':           'Beru0.jpg',
  'images/gallery/army.jpg':           'Rulers10.jpg',
  'images/gallery/antares.jpg':        'Antares21.jpg',
  'images/gallery/system.jpg':         'Anime Episode 10 Jinwoo prepares for job change quest.png',
  'images/gallery/double-dungeon.jpg': 'Double Dungeon 2.png',
  'images/gallery/sovereign.jpg':      'Rulers5.jpg',

  // episodes
  'images/episodes/s1e1.jpg': 'Double Dungeon 1.png',
  'images/episodes/s1e2.jpg': 'Double Dungeon 3.png',
  'images/episodes/s1e3.jpg': 'Anime Episode 4 Kasaka Snake.jpg',
  'images/episodes/s1e4.jpg': 'Anime Episode 10 artwork1.jpg',
  'images/episodes/s1e5.jpg': 'Anime Episode 11 Jinwoo beats Igris.jpg',
  'images/episodes/s1e6.jpg': 'Anime Episode 12 Jinwoo buys Knight Killer.png',
  'images/episodes/s2e1.jpg': 'Baran1.jpg',
  'images/episodes/s2e2.jpg': 'Rakan - S2 Episode 13.png',
  'images/episodes/s2e3.jpg': 'Sillad - S2 Episode 13.png',
  'images/episodes/s2e4.jpg': 'Beru0.jpg',

  // trailers
  'images/trailers/teaser.jpg': 'Solo Leveling (First Poster Anime).jpg',
  'images/trailers/main.jpg':   'Solo Leveling (Production Anime Poster).jpg',
  'images/trailers/s2.jpg':     'Solo Leveling ReAwakening Key Visual 2.jpeg',
  'images/trailers/cha.jpg':    'Cha Hae-In Anime.png',

  // news
  'images/news/premiere.jpg': 'Solo-leveling-official-poster.webp',
  'images/news/season2.jpg':  'Solo Leveling ReAwakening Key Visual 2.jpeg',
  'images/news/game.jpg':     'Solo leveling arise game Baek Yoonho character designs.jpg',
  'images/news/awards.jpg':   'Solo Leveling (Preview Poster).jpg',
  'images/news/music.jpg':    'Anime Cast Merchandise Group 2.jpg',
  'images/news/event.jpg':    'Anime Cast Merchandise Group 3.jpg',

  // social cover
  'backgrounds/og-cover.jpg': 'Solo Leveling (Production Anime Poster).jpg',
};

// ---- resolve File titles -> direct (thumbnailed) image URLs ------------------
async function resolveUrls(titles) {
  const urls = {};
  for (let i = 0; i < titles.length; i += 40) {
    const batch = titles.slice(i, i + 40);
    const qs = new URLSearchParams({
      action: 'query', format: 'json', prop: 'imageinfo',
      iiprop: 'url', iiurlwidth: '1400',
      titles: batch.map((t) => `File:${t}`).join('|'),
    });
    const res = await fetch(`${API}?${qs}`, { headers: { 'User-Agent': UA } });
    const data = await res.json();
    for (const page of Object.values(data.query.pages)) {
      const info = page.imageinfo?.[0];
      if (info) urls[page.title.replace(/^File:/, '')] = info.thumburl || info.url;
    }
    // normalize namespace fandom returns (spaces vs underscores)
  }
  return urls;
}

async function download(url, out) {
  const dest = join(pub, out);
  await mkdir(dirname(dest), { recursive: true });
  const res = await fetch(url, { headers: { 'User-Agent': UA, Referer: 'https://solo-leveling.fandom.com/' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(dest, buf);
  return buf.length;
}

async function main() {
  const entries = Object.entries(MAP);
  const titles = [...new Set(entries.map(([, t]) => t))];
  console.log(`\n⚔  Resolving ${titles.length} Solo Leveling images from Fandom…`);
  const urls = await resolveUrls(titles);

  // fandom sometimes returns titles with underscores; build a lenient lookup
  const lenient = {};
  for (const [k, v] of Object.entries(urls)) lenient[k.replace(/_/g, ' ')] = v;
  const lookup = (t) => urls[t] || lenient[t.replace(/_/g, ' ')];

  let ok = 0, fail = 0, bytes = 0;
  const q = [...entries];
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (q.length) {
      const [out, title] = q.shift();
      const url = lookup(title);
      if (!url) { fail++; console.error(`  ✗ ${out}: no URL for "${title}"`); continue; }
      try { bytes += await download(url, out); ok++; process.stdout.write('.'); }
      catch (e) { fail++; console.error(`\n  ✗ ${out} (${title}): ${e.message}`); }
    }
  }));

  console.log(`\n\n✓ ${ok} downloaded, ${fail} failed — ${(bytes / 1e6).toFixed(1)} MB`);
  console.log('  Saved under public/images and public/backgrounds.\n');
}

main().catch((e) => { console.error(e); process.exit(1); });

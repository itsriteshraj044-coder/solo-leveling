# Solo Leveling: ARISE — Cinematic Anime Experience

A AAA-quality, fully responsive fan tribute to **Solo Leveling**, built as an
immersive WebGL experience. Follow Sung Jin-Woo from the world's weakest E-rank
hunter to the sovereign **Shadow Monarch** — command the Shadow Army, face the
nine Monarchs, and explore the gates, guilds and hunters of the world.

> **Non-commercial fan project** for personal learning & portfolio use. Solo
> Leveling and its characters are © Chugong, D&C Media, REDICE Studio and
> licensors. Ships with generated placeholders — see [`public/ASSETS.md`](public/ASSETS.md).

---

## ✦ Features

- **Cinematic WebGL hero** — Three.js / React Three Fiber scene with a custom
  GLSL shadow-portal, GPU particle field, floating shards, bloom, chromatic
  aberration, vignette & noise post-processing, and a mouse-parallax camera rig.
- **Custom energy cursor** with magnetic trailing aura (desktop, `rAF`-driven).
- **Cinematic loader** with animated portal, live progress & rotating tips.
- **Lenis smooth scroll** wired into GSAP `ScrollTrigger` for parallax, pinned
  reveals and scroll-driven timelines.
- **Framer Motion** page transitions and scroll reveals throughout.
- **17 routes** — Home, Story, Characters + detail, Shadow Army, Monarchs,
  Hunters, Guilds, Weapons, Skills, Gates, Timeline, Episodes, Gallery,
  Trailers (YouTube lightbox), News, FAQ, Contact, and a themed 404.
- **100% JSON-driven** content — every page reads from `src/data/*.json`.
- **Graceful media fallbacks** — missing/copyrighted images render as on-brand
  SVG placeholders via `SmartImage`.
- **Fully responsive** from 320px folds to 4K/ultrawide, using fluid `clamp()`
  typography and adaptive layouts.
- **SEO & a11y** — per-route `<title>`/OG/Twitter/JSON-LD via React Helmet,
  `sitemap.xml`, `robots.txt`, skip-link, ARIA, focus states, and full
  `prefers-reduced-motion` support (disables smoothing, WebGL DPR & animations).
- **Performance** — route-level code splitting, lazy WebGL, manual vendor
  chunks, adaptive DPR, and `rAF` DOM writes for cursor/tilt.

## ✦ Tech Stack

React 19 · TypeScript · Vite 6 · Three.js · @react-three/fiber · @react-three/drei ·
@react-three/postprocessing · GSAP + ScrollTrigger · Framer Motion · Lenis ·
Zustand · @tanstack/react-query · React Router 7 · React Helmet Async ·
Tailwind CSS · React Icons.

## ✦ Getting Started

```bash
# 1. Install
npm install          # (add --legacy-peer-deps if your npm is strict)

# 2. Scaffold asset folders + placeholders (optional)
npm run assets:pull

# 3. Develop
npm run dev          # http://localhost:5173

# 4. Production build
npm run build
npm run preview
```

Requires **Node 18+** (developed on Node 24).

## ✦ Project Structure

```
src/
├── assets/          # local static imports (fonts loaded via <link>)
├── components/
│   ├── cards/       # CharacterCard, …
│   ├── cursor/      # CustomCursor
│   ├── feedback/    # Loader, PageFallback
│   ├── layout/      # Navbar, Footer, ScrollProgress
│   ├── seo/         # Seo (Helmet wrapper)
│   └── ui/          # Button, SmartImage, TiltCard, PowerBar, PageShell, …
├── data/            # ← all content lives here (JSON-driven)
├── hooks/           # useSmoothScroll, useReveal, useMousePosition, useMediaQuery
├── layouts/         # RootLayout
├── pages/           # one file per route
├── shaders/         # GLSL (portal, particles)
├── store/           # Zustand app store
├── three/           # HeroScene, Particles, ShadowPortal, FloatingShards
├── types/           # shared TypeScript models
├── utils/           # cn, placeholder generator
└── styles/          # global.css (Tailwind + cinematic layer)
```

## ✦ Editing Content

All content is data-driven — edit the JSON, no component changes required:

| File | Powers |
|------|--------|
| `data/site.json` | hero copy, stats, socials, disclaimer |
| `data/characters.json` | Characters grid + detail pages |
| `data/shadows.json` | Shadow Army |
| `data/monarchs.json` | Monarchs |
| `data/hunters.json` · `guilds.json` | Hunters & Guilds |
| `data/weapons.json` · `skills.json` · `gates.json` | power systems |
| `data/story.json` · `timeline.json` | narrative |
| `data/episodes.json` · `trailers.json` · `news.json` · `gallery.json` · `faqs.json` | media |
| `data/navigation.json` | nav + footer links |
| `data/assets.json` | asset → component manifest |

## ✦ Deployment

**Vercel** (config in `vercel.json`): import the repo → framework auto-detected
as Vite → deploy. SPA rewrites + long-cache asset headers included.

**Netlify** (config in `netlify.toml`): `build = npm run build`, `publish = dist`,
SPA redirect included.

Both are zero-config beyond the committed files.

## ✦ Accessibility & Performance Notes

- Honors `prefers-reduced-motion` (no smooth-scroll, static WebGL, no reveals).
- Keyboard-navigable with visible focus rings and a skip-to-content link.
- Lazy-loaded routes & WebGL keep the initial bundle lean.
- Users on weak GPUs can disable the 3D scene via the `webglEnabled` store flag.

## ✦ License

Code: MIT (do what you like with the implementation). Content & any media you
add: respect the original rights holders. See `public/ASSETS.md`.

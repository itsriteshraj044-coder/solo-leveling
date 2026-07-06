# Asset Guide

This project ships **without** copyrighted Solo Leveling artwork. Every image
referenced by the UI is defined in [`src/data/assets.json`](../src/data/assets.json)
and rendered through the `SmartImage` component, which draws an **on-brand SVG
placeholder** whenever the real file is missing. Nothing ever appears broken.

## Folder structure

```
public/
├── images/        # character renders, shadows, monarchs, weapons, gallery, episodes, news
├── videos/        # background loops (.webm / .mp4)
├── icons/         # extra svg icons
└── backgrounds/   # og-cover.jpg + full-bleed backdrops
```

## Bootstrap the folders & placeholders

```bash
npm run assets:pull          # creates folders + *.placeholder.svg guides
npm run assets:pull -- --fetch   # also downloads from scripts/asset-sources.json
```

## Replacing placeholders with real media

1. Open `src/data/assets.json` to see every expected path and which
   component uses it.
2. Drop a real file at that exact path (e.g. `public/images/characters/sung-jin-woo.webp`).
   The site picks it up automatically — no code changes needed.
3. For bulk downloads, create `scripts/asset-sources.json`:

   ```json
   {
     "/images/gallery/awakening.webp": "https://images.pexels.com/....jpg",
     "/videos/hero-loop.webm": "https://cdn.coverr.co/....webm"
   }
   ```

   then run `npm run assets:pull -- --fetch`.

## Recommended legal sources (personal / educational use)

| Type    | Sources |
|---------|---------|
| Images  | [Pexels](https://pexels.com), [Pixabay](https://pixabay.com), [Unsplash](https://unsplash.com), [Wikimedia Commons](https://commons.wikimedia.org) |
| Video   | [Coverr](https://coverr.co), [Mixkit](https://mixkit.co), [Pexels Video](https://pexels.com/videos), [Pixabay Video](https://pixabay.com/videos) |
| Fonts   | [Google Fonts](https://fonts.google.com) — Bebas Neue, Orbitron, Inter, Sora, Space Grotesk (all OFL) |

## Optimization checklist

- Export images as **WebP** or **AVIF** (target < 250 KB for renders).
- Encode background video as **WebM (VP9)** + an **MP4 (H.264)** fallback.
- Keep the social `og-cover.jpg` at **1200×630**.
- Use responsive sizes; `SmartImage` already lazy-loads and fades in.

## Legal note

Official Solo Leveling artwork is © Chugong, D&C Media, REDICE Studio and
licensors. Do **not** commit copyrighted art to a public repository. Use it
only locally for personal, non-commercial study.

/**
 * Generates an inline SVG data-URI used as a graceful fallback whenever a
 * (copyrighted) media asset is missing. Produces an on-brand shadow/aura
 * gradient with the item's label so the layout never shows a broken image.
 */
export function buildPlaceholder(label: string, color = '#3B82F6', accent = '#7C3AED'): string {
  const initials = label
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0] ?? '')
    .join('')
    .toUpperCase();

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">
  <defs>
    <radialGradient id="bg" cx="50%" cy="38%" r="75%">
      <stop offset="0%" stop-color="${color}" stop-opacity="0.55"/>
      <stop offset="45%" stop-color="${accent}" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#0A0A0A"/>
    </radialGradient>
    <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${accent}"/>
      <stop offset="100%" stop-color="${color}"/>
    </linearGradient>
    <filter id="b"><feGaussianBlur stdDeviation="18"/></filter>
  </defs>
  <rect width="800" height="1000" fill="#0A0A0A"/>
  <rect width="800" height="1000" fill="url(#bg)"/>
  <circle cx="400" cy="380" r="210" fill="none" stroke="url(#ring)" stroke-width="2.5" opacity="0.5"/>
  <circle cx="400" cy="380" r="150" fill="${color}" opacity="0.10" filter="url(#b)"/>
  <text x="400" y="410" font-family="Orbitron, sans-serif" font-size="150" font-weight="800"
    fill="#F8FAFC" text-anchor="middle" opacity="0.9">${initials}</text>
  <text x="400" y="640" font-family="Inter, sans-serif" font-size="34" letter-spacing="6"
    fill="#F8FAFC" text-anchor="middle" opacity="0.6">${escapeXml(label.toUpperCase())}</text>
  <text x="400" y="700" font-family="Inter, sans-serif" font-size="20" letter-spacing="3"
    fill="${accent}" text-anchor="middle" opacity="0.7">ASSET PLACEHOLDER</text>
</svg>`.trim();

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function escapeXml(s: string): string {
  return s.replace(/[<>&'"]/g, (c) =>
    ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c] as string,
  );
}

const PALETTES = [
  ["#a855f7", "#ec4899"],
  ["#f97316", "#ef4444"],
  ["#06b6d4", "#3b82f6"],
  ["#10b981", "#84cc16"],
  ["#f59e0b", "#f43f5e"],
  ["#8b5cf6", "#22d3ee"],
];

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

export function generateAvatarDataUrl(seed: string, size = 256): string {
  const seedKey = seed || "MEME";
  const h = hash(seedKey);
  const [c1, c2] = PALETTES[h % PALETTES.length]!;
  const letters = (seedKey.replace(/[^a-zA-Z0-9]/g, "").slice(0, 2) || "MM").toUpperCase();
  const rot = (h % 60) - 30;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1" gradientTransform="rotate(${rot})">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
      <radialGradient id="s" cx="30%" cy="30%" r="70%">
        <stop offset="0%" stop-color="white" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="white" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="${size}" height="${size}" rx="${size / 2}" fill="url(#g)"/>
    <rect width="${size}" height="${size}" rx="${size / 2}" fill="url(#s)"/>
    <text x="50%" y="54%" font-family="Space Grotesk, Inter, sans-serif" font-weight="700"
      font-size="${size * 0.42}" text-anchor="middle" dominant-baseline="middle"
      fill="white" letter-spacing="-1">${letters}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// Makes the site icon (favicon) in every size browsers, phones and Google use.
//
// The icon is drawn as pixel art on a 16x16 grid (ICONS below), so it stays
// sharp at 16px and gets a retro, pixel look at bigger sizes, like the logo.
// To switch design, change CHOSEN. To change a design, edit its grid:
//   . = transparent, then one letter per colour (see COLOURS).
//
// Not part of `npm run build`; the files are committed. Run it after a change:
//   node scripts/favicons/generate-favicons.mjs
//
// Output in public/ (served from the root of the site):
//   favicon.ico (16, 32, 48), favicon.svg, favicon-96.png,
//   apple-touch-icon.png (180), icon-192.png, icon-512.png
// Google shows the icon in search results; it needs a size that is a
// multiple of 48px, which favicon.ico and favicon-96.png provide.

import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const COLOURS = {
  g: '#36976f', // food green
  d: '#2a7757', // dark green
  p: '#e57a9c', // digital pink
  o: '#e88742', // general orange
  c: '#fffbf5', // cream
  w: '#ffffff',
};

const ICONS = {
  // B: white pixel K on green (chosen 2026-12-03)
  'k-green': [
    '.gggggggggggggg.',
    'gggggggggggggggg',
    'gggggggggggggggg',
    'ggggwwggggwwgggg',
    'ggggwwgggwwggggg',
    'ggggwwggwwgggggg',
    'ggggwwgwwggggggg',
    'ggggwwwwgggggggg',
    'ggggwwwwgggggggg',
    'ggggwwgwwggggggg',
    'ggggwwggwwgggggg',
    'ggggwwgggwwggggg',
    'ggggwwggggwwgggg',
    'gggggggggggggggg',
    'gggggggggggggggg',
    '.gggggggggggggg.',
  ],
  // C: green pixel K on cream, with a green / pink / orange bottom edge
  'k-cream': [
    '.gggggggggggggg.',
    'gccccccccccccccg',
    'gccccccccccccccg',
    'gcccddccccddcccg',
    'gcccddcccddccccg',
    'gcccddccddcccccg',
    'gcccddcddccccccg',
    'gcccddddcccccccg',
    'gcccddddcccccccg',
    'gcccddcddccccccg',
    'gcccddccddcccccg',
    'gcccddcccddccccg',
    'gcccddccccddcccg',
    'gccccccccccccccg',
    'ggggggpppppoooog',
    '.gggggpppppoooo.',
  ],
};

const CHOSEN = 'k-green';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '..', '..', 'public');

// One <rect> per run of same-coloured pixels in a row; crispEdges keeps the
// pixels sharp when scaled.
function toSvg(grid) {
  const rects = grid.flatMap((row, y) => {
    const runs = [];
    for (let x = 0; x < row.length;) {
      let end = x;
      while (row[end + 1] === row[x]) end++;
      if (row[x] !== '.') runs.push(`<rect x="${x}" y="${y}" width="${end - x + 1}" height="1" fill="${COLOURS[row[x]]}"/>`);
      x = end + 1;
    }
    return runs;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges">${rects}</svg>\n`;
}

const svg = toSvg(ICONS[CHOSEN]);
writeFileSync(path.join(out, 'favicon.svg'), svg);

const png = (size) => sharp(Buffer.from(svg), { density: 72 * size / 16 * 4 })
  .resize(size, size, { kernel: 'nearest' }).png().toBuffer();

const files = { 'favicon-96.png': 96, 'apple-touch-icon.png': 180, 'icon-192.png': 192, 'icon-512.png': 512 };
for (const [name, size] of Object.entries(files)) {
  writeFileSync(path.join(out, name), await png(size));
}

// favicon.ico: a small container holding PNGs of 16, 32 and 48px.
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map(png));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((size, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(size, e); header.writeUInt8(size, e + 1);
  header.writeUInt16LE(1, e + 4); header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(images[i].length, e + 8); header.writeUInt32LE(offset, e + 12);
  offset += images[i].length;
});
writeFileSync(path.join(out, 'favicon.ico'), Buffer.concat([header, ...images]));

console.log(`Icon "${CHOSEN}" written to public/: favicon.ico, favicon.svg, ${Object.keys(files).join(', ')}`);

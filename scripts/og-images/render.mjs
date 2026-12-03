// Renders the link-preview images (og:image) from template.html.
//
// These images only change when the design changes, so they are not part of
// `npm run build`. The PNGs are committed in public/images/site/.
//
// Usage (needs Playwright with Chromium installed once:
//   npx playwright install chromium):
//   node scripts/og-images/render.mjs
//
// Output: public/images/site/og-home.png, og-food.png, og-digital.png and
// og-card.png (compact version from compact.html, used on the general pages)
// (1200x627, the size LinkedIn recommends; also fine for Facebook, WhatsApp
// and X).

import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const template = pathToFileURL(path.join(here, 'template.html')).href;
const outDir = path.join(here, '..', '..', 'public', 'images', 'site');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 627 } });

for (const variant of ['home', 'food', 'digital']) {
  await page.goto(`${template}?v=${variant}`);
  await page.evaluate(() => document.fonts.ready);
  const file = path.join(outDir, `og-${variant}.png`);
  await page.screenshot({ path: file });
  console.log('Saved', path.relative(process.cwd(), file));
}

// The compact image for the general pages (readable as a small thumbnail).
await page.goto(pathToFileURL(path.join(here, 'compact.html')).href);
await page.evaluate(() => document.fonts.ready);
const card = path.join(outDir, 'og-card.png');
await page.screenshot({ path: card });
console.log('Saved', path.relative(process.cwd(), card));

await browser.close();

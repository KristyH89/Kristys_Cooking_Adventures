// scripts/generate-pages.js
//
// Makes the Dutch and Swedish copies of the fixed pages: index.html becomes
// nl/index.html and sv/index.html, and so on for every page in
// STATIC_PAGES (site.config.js). The copies are identical to the English
// source; the text is picked per language while Vite builds the page
// (see scripts/i18n.js). So only ever edit the files in the root: nl/ and
// sv/ are made again on every build and dev start, and are not in Git.

import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'fs';
import { resolve, dirname } from 'path';
import { STATIC_PAGES } from '../site.config.js';
import { ROOT, OTHER_LANGUAGES } from './i18n.js';

for (const { prefix } of OTHER_LANGUAGES) {
  // Start clean, so a page that was removed does not linger in nl/ or sv/.
  rmSync(resolve(ROOT, prefix), { recursive: true, force: true });
  for (const page of STATIC_PAGES) {
    const target = resolve(ROOT, prefix, page);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, readFileSync(resolve(ROOT, page), 'utf-8'), 'utf-8');
  }
}
console.log(`Copied ${STATIC_PAGES.length} pages into ${OTHER_LANGUAGES.map((l) => l.prefix).join(' and ')}.`);

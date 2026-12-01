// scripts/check-translations.js
//
// Checks that every language is complete, before the site is built.
// Run with: npm run check (npm run build runs it automatically first).
//
// Stops the build (errors) when:
//   - a page or template has a {{#en}} block without a {{#nl}} and {{#sv}}
//     block next to it (they are counted per file);
//   - a translated recipe has a different number of ingredients, steps or
//     sections than the English one, so lines would be missing;
//   - a translation file mentions a recipe, category, project or timeline
//     item that does not exist (usually a typo in the slug or id).
// Only warns when a recipe, category, project or timeline item has no
// translation yet: the site then shows the English text for it.
//
// A missing language in {{t en="…" nl="…" sv="…"}} is caught while the
// pages are built (scripts/i18n.js).

import { readFileSync, existsSync } from 'fs';
import { resolve } from 'path';
import { STATIC_PAGES } from '../site.config.js';
import { ROOT, OTHER_LANGUAGES } from './i18n.js';

const errors = [];
const warnings = [];
const readJson = (file) => JSON.parse(readFileSync(resolve(ROOT, file), 'utf-8'));
const readLocale = (lang, name) => {
  const file = resolve(ROOT, 'locales', lang, `${name}.json`);
  return existsSync(file) ? readJson(file) : {};
};

// 1. Language blocks in pages, templates and partials
const sourceFiles = [
  ...STATIC_PAGES,
  '404.html',
  'templates/recipe.hbs',
  'templates/category.hbs',
  'partials/navbar.hbs',
  'partials/footer.hbs',
  'partials/digital-subnav.hbs',
];
for (const file of sourceFiles) {
  const source = readFileSync(resolve(ROOT, file), 'utf-8');
  const count = (code) => (source.match(new RegExp(`\\{\\{#${code}\\}\\}`, 'g')) || []).length;
  const en = count('en');
  for (const { code } of OTHER_LANGUAGES) {
    if (count(code) !== en) {
      errors.push(`${file}: ${en} {{#en}} block(s) but ${count(code)} {{#${code}}} block(s)`);
    }
  }
}

// 2. Data translations
const sameLength = (lang, where, english, translated) => {
  if (english === undefined) return;
  if (!Array.isArray(translated) || translated.length !== english.length) {
    errors.push(`${lang}: ${where} has ${translated?.length ?? 0} lines, English has ${english.length}`);
  }
};

const datasets = [
  { name: 'recipes', items: readJson('recipes.json'), key: 'slug' },
  { name: 'categories', items: readJson('categories.json'), key: 'slug' },
  { name: 'projects', items: readJson('projects.json').projects.filter((p) => p.public === true), key: 'slug', all: readJson('projects.json').projects },
  { name: 'timeline', items: readJson('timeline.json').items, key: 'id' },
];

for (const { code: lang } of OTHER_LANGUAGES) {
  for (const { name, items, key, all = items } of datasets) {
    const translations = readLocale(lang, name);
    for (const id of Object.keys(translations)) {
      if (id.startsWith('_')) continue; // _comment
      if (!all.some((item) => item[key] === id)) {
        errors.push(`${lang}: locales/${lang}/${name}.json has "${id}", which is not in ${name}.json`);
      }
    }
    for (const item of items) {
      const tr = translations[item[key]];
      if (!tr) {
        warnings.push(`${lang}: ${name} "${item[key]}" is not translated yet`);
        continue;
      }
      if (name !== 'recipes') continue;
      const where = `recipe "${item.slug}"`;
      sameLength(lang, `${where} ingredients`, item.ingredients, tr.ingredients);
      sameLength(lang, `${where} steps`, item.steps, tr.steps);
      sameLength(lang, `${where} storage`, item.storage, tr.storage);
      sameLength(lang, `${where} optional items`, item.optional?.items, tr.optional?.items);
      if (item.sections) {
        sameLength(lang, `${where} sections`, item.sections, tr.sections);
        item.sections.forEach((section, i) => {
          sameLength(lang, `${where} section "${section.title}" ingredients`, section.ingredients, tr.sections?.[i]?.ingredients);
          sameLength(lang, `${where} section "${section.title}" steps`, section.steps, tr.sections?.[i]?.steps);
        });
      }
    }
  }
}

if (warnings.length) console.warn(`⚠ ${warnings.length} item(s) shown in English for now:\n  ${warnings.join('\n  ')}`);
if (errors.length) {
  console.error(`✖ Translation problems:\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log(`✓ Translations checked (${OTHER_LANGUAGES.map((l) => l.code).join(', ')}).`);

// scripts/generate-recipes.js
//
// Reads recipes.json and categories.json, fills in the recipe.hbs and
// category.hbs templates, and writes the result as separate .html files
// into recipe/ and categories/, and the same in every other language
// (nl/recipe/, sv/categories/ and so on). Translations of the recipe texts
// are in locales/<language>/recipes.json (see "Languages" in README.md).
// Run this with: npm run generate
// (npm run build and npm run dev already run it automatically first)
//
// vite.config.js reads the same JSON files to know which pages to build,
// so a new recipe only needs an entry in recipes.json and a photo in
// public/images/recipe-photos/. The photo can also come later: leave
// "image" out and the pages show a green pixel pattern instead.

import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { resolve } from 'path';
import Handlebars from 'handlebars';
import { SITE_URL, LANGUAGES, DEFAULT_LANG, STATIC_PAGES } from '../site.config.js';
import { ROOT, base, helpers, loadData, baseContext } from './i18n.js';

console.log('Script started.');

// 1. Load the templates
const recipeTemplate = Handlebars.compile(readFileSync(resolve(ROOT, 'templates/recipe.hbs'), 'utf-8'));
const categoryTemplate = Handlebars.compile(readFileSync(resolve(ROOT, 'templates/category.hbs'), 'utf-8'));
console.log('Templates loaded and compiled.');

// 2. Register the same partials and helpers the rest of the site uses,
//    so {{> navbar}}, {{route ...}} and {{t ...}} also work in this script.
for (const name of ['navbar', 'footer', 'fonts', 'head-languages', 'head-share', 'head-icons']) {
  Handlebars.registerPartial(name, readFileSync(resolve(ROOT, `partials/${name}.hbs`), 'utf-8'));
}
Handlebars.registerHelper(helpers);
console.log('Partials and helpers registered.');

// Structured data (schema.org/Recipe) for search engines and AI tools.
// Google uses it for recipe results with a photo; it only contains what is
// really in recipes.json, so nothing is guessed. Optional fields in
// recipes.json that are picked up when present:
//   "servings": 4            -> recipeYield, and the portion buttons
//   "prepTime": "PT20M"      -> ISO 8601 durations (PT1H30M = 1.5 hours)
//   "cookTime": "PT45M"
//   "totalTime": "PT1H5M"
function buildRecipeJsonLd(recipe, lang, categories) {
  const sections = recipe.sections || [];
  const ingredients = [
    ...(recipe.ingredients || []),
    ...sections.flatMap((section) => section.ingredients || []),
  ];

  const toSteps = (steps = []) => steps.map((text) => ({ '@type': 'HowToStep', text }));
  const instructions = recipe.steps
    ? toSteps(recipe.steps)
    : sections
        .filter((section) => section.steps?.length)
        .map((section) => ({
          '@type': 'HowToSection',
          name: section.title,
          itemListElement: toSteps(section.steps),
        }));

  const categoryNames = (recipe.category || [])
    .map((slug) => categories.find((category) => category.slug === slug)?.title)
    .filter(Boolean);

  const data = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: recipe.title,
    image: recipe.image ? [`${SITE_URL}/images/recipe-photos/${recipe.image}`] : undefined,
    description: recipe.output || recipe.intro,
    author: { '@type': 'Person', name: 'Kristy', url: `${SITE_URL}/${prefixOf(lang)}about.html` },
    url: `${SITE_URL}/${prefixOf(lang)}recipe/${recipe.slug}.html`,
    inLanguage: recipe.translated ? lang : DEFAULT_LANG,
    recipeCategory: categoryNames.length ? categoryNames.join(', ') : undefined,
    recipeYield: recipe.servings ? String(recipe.servings) : undefined,
    prepTime: recipe.prepTime,
    cookTime: recipe.cookTime,
    totalTime: recipe.totalTime,
    recipeIngredient: ingredients,
    recipeInstructions: instructions,
  };

  // JSON.stringify drops the undefined fields. "<" is escaped so a recipe
  // text can never close the <script> tag early.
  return JSON.stringify(data, null, 2).replace(/</g, '\\u003c');
}

const prefixOf = (lang) => LANGUAGES.find((l) => l.code === lang).prefix;

// 3. Generate every recipe and category page, once per language.
let generated = 0;
const untranslated = [];

for (const { code: lang, prefix } of LANGUAGES) {
  const { recipes, categories } = loadData(lang);
  mkdirSync(resolve(ROOT, prefix, 'recipe'), { recursive: true });
  mkdirSync(resolve(ROOT, prefix, 'categories'), { recursive: true });

  for (const recipe of recipes) {
    if (!recipe.translated) untranslated.push(`${lang}: recipe ${recipe.slug}`);
    const page = `recipe/${recipe.slug}.html`;
    const html = recipeTemplate({
      ...baseContext(lang, page),
      ...recipe,
      jsonLd: buildRecipeJsonLd(recipe, lang, categories),
    });
    writeFileSync(resolve(ROOT, prefix, page), html, 'utf-8');
    generated++;
  }

  // Category pages list the recipes that have this category's slug in
  // their "category" array.
  for (const category of categories) {
    if (!category.translated) untranslated.push(`${lang}: category ${category.slug}`);
    const page = `categories/${category.slug}.html`;
    const html = categoryTemplate({
      ...baseContext(lang, page),
      categorySlug: category.slug,
      categoryTitle: category.title,
      categoryDescription: category.description,
      recipes: recipes.filter((recipe) => Array.isArray(recipe.category) && recipe.category.includes(category.slug)),
    });
    writeFileSync(resolve(ROOT, prefix, page), html, 'utf-8');
    generated++;
  }
}
console.log(`Generated ${generated} recipe and category pages in ${LANGUAGES.length} languages.`);

// A recipe without a translation is still shown in that language's site,
// in English, with a short note (templates/recipe.hbs). Listed here so it
// is easy to see what still needs translating.
if (untranslated.length) {
  console.warn(`\n⚠ Not translated yet (shown in English):\n  ${untranslated.join('\n  ')}\n`);
}

// 4. Generate public/sitemap.xml listing every page on the site.
//    Search engines use this to discover and index pages more reliably.
//    Files in public/ are copied as-is to the root of the deployed site,
//    so this ends up at <SITE_URL>/sitemap.xml.
console.log('Generating public/sitemap.xml...');

const siteUrl = SITE_URL;
const today = new Date().toISOString().split('T')[0];

const { recipes, categories } = loadData(DEFAULT_LANG);
const pages = [
  ...STATIC_PAGES,
  ...categories.map((category) => `categories/${category.slug}.html`),
  ...recipes.map((recipe) => `recipe/${recipe.slug}.html`),
];

// Every page once per language, each with links to its other language
// versions (hreflang), so Google shows Swedish visitors the Swedish page.
const alternatesXml = (page) =>
  [
    ...LANGUAGES.map(({ code, prefix }) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${siteUrl}/${prefix}${page}" />`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}/${page}" />`,
  ].join('\n');

const sitemapEntries = LANGUAGES.flatMap(({ prefix }) =>
  pages.map((page) => `  <url>
    <loc>${siteUrl}/${prefix}${page}</loc>
    <lastmod>${today}</lastmod>
${alternatesXml(page)}
  </url>`),
);

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries.join('\n')}
</urlset>
`;

writeFileSync(resolve(ROOT, 'public/sitemap.xml'), sitemapXml, 'utf-8');
console.log(`Generated public/sitemap.xml with ${sitemapEntries.length} URLs.`);

// 5. Generate public/robots.txt so search engines can find the sitemap.
const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;
writeFileSync(resolve(ROOT, 'public/robots.txt'), robotsTxt, 'utf-8');
console.log('Generated public/robots.txt.');

console.log('Done.');

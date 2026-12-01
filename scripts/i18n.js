// scripts/i18n.js
//
// Everything the build needs to make the site in several languages.
// Used by vite.config.js (the fixed pages) and scripts/generate-recipes.js
// (recipe and category pages), so both work the same way.
//
// How translations are stored (see "Languages" in README.md):
//
// - Text on the fixed pages and in templates/ sits right next to the
//   English text, so all three versions are edited together:
//     {{t en="Latest recipes" nl="Nieuwste recepten" sv="Senaste recepten"}}
//   and for longer text with HTML inside:
//     {{#en}}<p>…</p>{{/en}} {{#nl}}<p>…</p>{{/nl}} {{#sv}}<p>…</p>{{/sv}}
// - The data files (recipes.json, categories.json, projects.json,
//   timeline.json, places.json) stay in English. The translations live in
//   locales/<language>/<same name>.json, per recipe/category/project slug
//   (timeline: per id). Only the fields that are text are in there; a field
//   in the translation replaces the English field.

import { readFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import {
  SITE_URL,
  LANGUAGES,
  DEFAULT_LANG,
  navItemsWithCategories,
  digitalNavItems,
} from '../site.config.js';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const base = '/';

const readJson = (file) => JSON.parse(readFileSync(resolve(ROOT, file), 'utf-8'));
const readLocale = (lang, name) => {
  const file = resolve(ROOT, 'locales', lang, `${name}.json`);
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf-8')) : {};
};

export const getLanguage = (code) => LANGUAGES.find((language) => language.code === code);
export const OTHER_LANGUAGES = LANGUAGES.filter((language) => language.code !== DEFAULT_LANG);

// "/nl/digital/examples.html" -> { lang: 'nl', page: 'digital/examples.html' }
export function parsePagePath(pagePath) {
  const clean = pagePath.replace(/^\/+/, '');
  const language = OTHER_LANGUAGES.find((l) => clean.startsWith(l.prefix));
  const page = language ? clean.slice(language.prefix.length) : clean;
  return { lang: language ? language.code : DEFAULT_LANG, page: page || 'index.html' };
}

// Replaces the English text fields of an item with its translation.
// "translated" tells the templates whether a translation was found.
function localize(item, translation, lang) {
  if (lang === DEFAULT_LANG) return { ...item, translated: true };
  if (!translation) return { ...item, translated: false };
  return { ...item, ...translation, translated: true };
}

// All data for one language, read once and kept.
const cache = new Map();
export function loadData(lang) {
  if (cache.has(lang)) return cache.get(lang);

  const tr = (name) => (lang === DEFAULT_LANG ? {} : readLocale(lang, name));

  const recipeTr = tr('recipes');
  const recipes = readJson('recipes.json').map((r) => localize(r, recipeTr[r.slug], lang));

  const categoryTr = tr('categories');
  const categories = readJson('categories.json').map((c) => localize(c, categoryTr[c.slug], lang));

  // Website projects (client names left out on purpose). Only entries with
  // "public": true are shown, so work can be prepared before it is shown.
  const projectTr = tr('projects');
  const projects = readJson('projects.json')
    .projects.filter((project) => project.public === true)
    .map((project, i) => ({
      ...localize(project, projectTr[project.slug], lang),
      number: String(i + 1).padStart(2, '0'),
    }));

  // Examples for Digital Adventures, same "public" rule (keyed by "media").
  const exampleTr = tr('digital-examples');
  const digitalExamples = readJson('digital-examples.json')
    .filter((example) => example.public === true)
    .map((example) => localize(example, exampleTr[example.media], lang));

  const timelineTr = tr('timeline');
  const timeline = readJson('timeline.json').items.map((item) => localize(item, timelineTr[item.id], lang));

  // Travel data for the About page. Place and country names that are
  // spelled differently in a language are in locales/<lang>/places.json.
  const travel = readJson('places.json');
  const placeTr = tr('places');
  const placeName = (name) => placeTr.names?.[name] || name;
  const countryName = (name) => placeTr.countries?.[name] || name;
  const placesByCountry = [];
  for (const place of travel.places) {
    const country = countryName(place.country);
    let group = placesByCountry.find((entry) => entry.country === country);
    if (!group) {
      group = { country, places: [] };
      placesByCountry.push(group);
    }
    group.places.push(placeName(place.name));
  }
  placesByCountry.sort((a, b) => a.country.localeCompare(b.country, lang));
  // The road trip ends where it started, so list each stop only once.
  const roadTripStops = [...new Set(travel.roadTrip.stops.map((stop) => placeName(stop.name)))];

  const data = {
    recipes,
    categories,
    projects,
    digitalExamples,
    timeline,
    travel,
    placeName,
    countryName,
    placesByCountry,
    placeCount: travel.places.length,
    countryCount: placesByCountry.length,
    roadTrip: {
      title: placeTr.roadTripTitle || travel.roadTrip.title,
      stops: roadTripStops,
      sights: travel.roadTrip.sights,
    },
  };
  cache.set(lang, data);
  return data;
}

// Context that every page gets, in the language of that page.
// "page" is the path without the language folder, such as "food.html".
export function baseContext(lang, page) {
  const language = getLanguage(lang);
  const data = loadData(lang);
  return {
    base,
    siteUrl: SITE_URL,
    lang,
    language,
    langPrefix: language.prefix,
    page,
    pageUrl: `${SITE_URL}/${language.prefix}${page}`,
    // Links to this same page in every language: language switcher in the
    // navbar and <link rel="alternate" hreflang> in <head>.
    alternates: LANGUAGES.map((l) => ({
      ...l,
      href: `${SITE_URL}/${l.prefix}${page}`,
      path: `${base}${l.prefix}${page}`,
      current: l.code === lang,
    })),
    defaultUrl: `${SITE_URL}/${page}`,
    navItems: navItemsWithCategories(data.categories, lang),
    digitalNavItems: digitalNavItems(lang),
  };
}

// Handlebars helpers, shared by Vite and the recipe generator. The language
// comes from the page context (options.data.root.lang), so the same
// template works for every language.
const langOf = (options) => options.data.root.lang || DEFAULT_LANG;

export const helpers = {
  // Link to a page in the language of the current page:
  // {{route 'food.html'}} -> /food.html, /nl/food.html or /sv/food.html
  route: (path, options) => `${base}${getLanguage(langOf(options)).prefix}${path}`,
  eq: (a, b) => a === b,
  concat: (...args) => args.slice(0, -1).join(''),
  // True when a media file is a video (shown with <video> instead of <img>)
  isVideo: (file) => /\.(mp4|webm)$/i.test(file || ''),

  // Short text in all languages: {{t en="Hi" nl="Hoi" sv="Hej"}}.
  // "{n}" in the text is replaced by n=...: {{t en="{n} recipes" … n=recipeCount}}.
  // A missing language stops the build, so no page goes online half translated.
  t(options) {
    const lang = langOf(options);
    const text = options.hash[lang];
    if (text === undefined) {
      throw new Error(`Missing "${lang}" translation for: ${JSON.stringify(options.hash[DEFAULT_LANG])}`);
    }
    return String(text).replace(/\{(\w+)\}/g, (match, key) => (key in options.hash ? options.hash[key] : match));
  },

  // Place name (and country) in the language of the page, used on the
  // travel maps: {{placeName "Cologne" "Germany"}} -> "Keulen, Duitsland".
  placeName(name, country, options) {
    const data = loadData(langOf(options ?? country));
    const place = data.placeName(name);
    return typeof country === 'string' ? `${place}, ${data.countryName(country)}` : place;
  },

  // Longer text with HTML: {{#en}}…{{/en}}{{#nl}}…{{/nl}}{{#sv}}…{{/sv}}.
  // Only the block of the current language is shown.
  ...Object.fromEntries(
    LANGUAGES.map(({ code }) => [
      code,
      function (options) {
        return langOf(options) === code ? options.fn(this) : '';
      },
    ]),
  ),
};

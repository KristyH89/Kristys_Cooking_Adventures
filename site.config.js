// site.config.js
//
// Central settings for the whole site. Change the address here when the
// site moves to a new domain: sitemap.xml, robots.txt and the social
// media preview tags (Open Graph / Twitter) all read SITE_URL from here.

export const SITE_URL = 'https://kristys-creative-adventures.vercel.app';

// Languages of the site. English is the main language and lives at the
// root (/food.html); the others get their own folder (/nl/food.html,
// /sv/food.html). "prefix" is that folder. See "Languages" in README.md.
export const LANGUAGES = [
  { code: 'en', prefix: '', label: 'EN', name: 'English', ogLocale: 'en_GB' },
  { code: 'nl', prefix: 'nl/', label: 'NL', name: 'Nederlands', ogLocale: 'nl_NL' },
  { code: 'sv', prefix: 'sv/', label: 'SV', name: 'Svenska', ogLocale: 'sv_SE' },
];
export const DEFAULT_LANG = 'en';

// The fixed pages, built once per language. Recipe and category pages are
// added automatically from recipes.json and categories.json.
export const STATIC_PAGES = [
  'index.html',
  'food.html',
  'digital.html',
  'digital/examples.html',
  'digital/what-i-do.html',
  'about.html',
  'contact.html',
];

// Main navigation, used by the navbar and the footer (partials/).
// "key" is matched against the active="..." value a page passes to the
// navbar partial, to highlight the current page. "label" has one text per
// language.
export const NAV_ITEMS = [
  { key: 'home', label: { en: 'Home', nl: 'Home', sv: 'Hem' }, path: 'index.html' },
  { key: 'food', label: { en: 'Food', nl: 'Eten', sv: 'Mat' }, path: 'food.html' },
  { key: 'digital', label: { en: 'Digital', nl: 'Digitaal', sv: 'Digitalt' }, path: 'digital.html' },
  { key: 'about', label: { en: 'About', nl: 'Over mij', sv: 'Om mig' }, path: 'about.html' },
  { key: 'contact', label: { en: 'Contact', nl: 'Contact', sv: 'Kontakt' }, path: 'contact.html' },
];

// Main navigation in one language, with the Food dropdown filled in: every
// category (already in that language) becomes a link under "Food". Used by
// vite.config.js and scripts/generate-recipes.js, so all pages get the
// same menu.
export const navItemsWithCategories = (categories, lang = DEFAULT_LANG) =>
  NAV_ITEMS.map((item) => {
    const localized = { ...item, label: item.label[lang] };
    return item.key === 'food'
      ? { ...localized, children: categories.map((c) => ({ label: c.title, path: `categories/${c.slug}.html` })) }
      : localized;
  });

// Sub-navigation shown on the Digital Adventures pages
// (partials/digital-subnav.hbs). Same "key" idea as NAV_ITEMS.
export const DIGITAL_NAV_ITEMS = [
  { key: 'overview', label: { en: 'Overview', nl: 'Overzicht', sv: 'Översikt' }, path: 'digital.html' },
  { key: 'examples', label: { en: 'Examples', nl: 'Voorbeelden', sv: 'Exempel' }, path: 'digital/examples.html' },
  { key: 'what-i-do', label: { en: 'What I do', nl: 'Wat ik doe', sv: 'Vad jag gör' }, path: 'digital/what-i-do.html' },
];

export const digitalNavItems = (lang = DEFAULT_LANG) =>
  DIGITAL_NAV_ITEMS.map((item) => ({ ...item, label: item.label[lang] }));

// Profiles linked on the contact page (the "P.S." on the postcard).
// A link with an empty url is left out.
export const CONTACT_LINKS = [
  { key: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/kristyheijenk' },
  { key: 'github', label: 'GitHub', url: 'https://github.com/KristyH89' },
];

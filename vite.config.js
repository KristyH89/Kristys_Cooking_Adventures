import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import handlebars from 'vite-plugin-handlebars'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'
import { resolve } from 'path'
import { LANGUAGES, STATIC_PAGES, CONTACT_LINKS } from './site.config.js'
import { base, helpers, loadData, baseContext, parsePagePath } from './scripts/i18n.js'

const outDir = 'dist'

// Every page that Vite should build, in every language. The English pages
// are the source files in the root. The copies in nl/ and sv/ are made by
// scripts/generate-pages.js, and the recipe and category pages by
// scripts/generate-recipes.js, so adding a recipe never requires editing
// this file.
const { recipes, categories } = loadData('en')
const pages = {
  // Vercel shows 404.html automatically for addresses that do not exist.
  404: resolve(__dirname, '404.html'),
}
for (const { prefix } of LANGUAGES) {
  const files = [
    ...STATIC_PAGES,
    ...recipes.map((recipe) => `recipe/${recipe.slug}.html`),
    ...categories.map((category) => `categories/${category.slug}.html`),
  ]
  for (const file of files) {
    const path = `${prefix}${file}`
    pages[path.replace(/\.html$/, '')] = resolve(__dirname, path)
  }
}

// What a page can use in its Handlebars, in the language of that page
// (taken from its folder: /nl/... is Dutch, /sv/... is Swedish).
function pageContext(pagePath) {
  const { lang, page } = parsePagePath(pagePath)
  const data = loadData(lang)
  return {
    ...baseContext(lang, page),
    digitalExamples: data.digitalExamples,
    projects: data.projects,
    // Used on digital/what-i-do.html
    timeline: data.timeline,
    // Used on the home page and food.html
    // Newest first, with the category names for the label on each card
    latestRecipes: data.recipes.slice(-8).reverse().map((recipe) => ({
      ...recipe,
      categoryTitle: data.categories.find((c) => c.slug === recipe.category?.[0])?.title,
    })),
    categories: data.categories,
    recipeCount: data.recipes.length,
    categoryCount: data.categories.length,
    // Used on the About page
    placesByCountry: data.placesByCountry,
    placeCount: data.placeCount,
    countryCount: data.countryCount,
    roadTrip: data.roadTrip,
    // Used on the contact page
    contactLinks: CONTACT_LINKS.filter((link) => link.url),
  }
}

export default defineConfig({
  base,
  root: '.',

  plugins: [
    tailwindcss(),

    handlebars({
      partialDirectory: resolve(__dirname, 'partials'),
      context: pageContext,
      helpers,
    }),

    ViteImageOptimizer({
      includePublic: true,
      jpeg: { quality: 80 },
      jpg: { quality: 80 },
      png: { quality: 80 },
      webp: { lossless: false, quality: 80 },
    }),
  ],

  build: {
    outDir,
    emptyOutDir: true,
    rollupOptions: {
      input: pages,
    },
  },
})

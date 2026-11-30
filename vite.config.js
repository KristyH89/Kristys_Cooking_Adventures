import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import handlebars from 'vite-plugin-handlebars'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'
import { resolve } from 'path'
import { readFileSync } from 'fs'
import { SITE_URL, DIGITAL_NAV_ITEMS, navItemsWithCategories } from './site.config.js'

// The site is only hosted on Vercel, at the root of the domain.
const base = '/'
const outDir = 'dist'

// Every page that Vite should build. The fixed pages are listed by hand;
// recipe and category pages are read from recipes.json and
// categories.json, so adding a recipe never requires editing this file.
const readJson = (file) => JSON.parse(readFileSync(resolve(__dirname, file), 'utf-8'))
const recipes = readJson('recipes.json')
const categories = readJson('categories.json')

// Examples for Digital Adventures. Only entries with "public": true are
// shown, so work can be prepared before permission to publish it is given.
const digitalExamples = readJson('digital-examples.json').filter((example) => example.public === true)
// Website projects (client names left out on purpose), same "public" rule.
const projects = readJson('projects.json')
  .projects.filter((project) => project.public === true)
  .map((project, i) => ({ ...project, number: String(i + 1).padStart(2, '0') }))

// Travel data for the About page. The maps themselves are drawn by
// scripts/generate-maps.js; here it is grouped for the lists under the maps.
const travel = readJson('places.json')
const timeline = readJson('timeline.json').items
const placesByCountry = []
for (const place of travel.places) {
  let group = placesByCountry.find((entry) => entry.country === place.country)
  if (!group) {
    group = { country: place.country, places: [] }
    placesByCountry.push(group)
  }
  group.places.push(place.name)
}
placesByCountry.sort((a, b) => a.country.localeCompare(b.country))
// The road trip ends where it started, so list each stop only once.
const roadTripStops = [...new Set(travel.roadTrip.stops.map((stop) => stop.name))]

const pages = {
  index: resolve(__dirname, 'index.html'),
  food: resolve(__dirname, 'food.html'),
  digital: resolve(__dirname, 'digital.html'),
  about: resolve(__dirname, 'about.html'),
  'digital/examples': resolve(__dirname, 'digital/examples.html'),
  'digital/what-i-do': resolve(__dirname, 'digital/what-i-do.html'),
  contact: resolve(__dirname, 'contact.html'),
  // Vercel shows 404.html automatically for addresses that do not exist.
  404: resolve(__dirname, '404.html'),
}

for (const recipe of recipes) {
  pages[`recipe/${recipe.slug}`] = resolve(__dirname, `recipe/${recipe.slug}.html`)
}

for (const category of categories) {
  pages[`categories/${category.slug}`] = resolve(__dirname, `categories/${category.slug}.html`)
}

export default defineConfig({
  base,
  root: '.',

  plugins: [
    tailwindcss(),

    handlebars({
      partialDirectory: resolve(__dirname, 'partials'),
      context: {
        base,
        siteUrl: SITE_URL,
        // Food gets a dropdown with every category (partials/navbar.hbs)
        navItems: navItemsWithCategories(categories),
        digitalNavItems: DIGITAL_NAV_ITEMS,
        digitalExamples,
        projects,
        // Used on digital/what-i-do.html
        timeline,
        // Used on the home page
        // Newest first, with the category names for the label on each card
        latestRecipes: recipes.slice(-8).reverse().map((recipe) => ({
          ...recipe,
          categoryTitle: categories.find((c) => c.slug === recipe.category?.[0])?.title,
        })),
        recipeCount: recipes.length,
        categoryCount: categories.length,
        // Used on the About page
        placesByCountry,
        placeCount: travel.places.length,
        countryCount: placesByCountry.length,
        roadTrip: { title: travel.roadTrip.title, stops: roadTripStops, sights: travel.roadTrip.sights },
      },
      helpers: {
        route: (path) => `${base}${path}`,
        eq: (a, b) => a === b,
        concat: (...args) => args.slice(0, -1).join(''),
        // True when a media file is a video (shown with <video> instead of <img>)
        isVideo: (file) => /\.(mp4|webm)$/i.test(file || ''),
      }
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
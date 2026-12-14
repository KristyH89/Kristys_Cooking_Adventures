![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![Responsive-Design](https://img.shields.io/badge/Responsive-Design-green)

# 🌐 Workshop2_HTML_CSS

For this workshop project, I chose to combine two things I truly enjoy: building websites and cooking (and of course, enjoying the food as well).
With this website, I want to showcase some of my cooking skills while practicing and demonstrating my HTML and CSS knowledge. This project allows me to be creative both in the kitchen and in front of the computer.

The original workshop instructions are included below this report. I used them as a guideline and followed each step carefully while developing the project.

Go to https://kristys-creative-adventures.vercel.app/ to view the result. I will keep adding recipies to the website. 

---

## 📚 My Learning Process

This document contains the different steps, improvements, and lessons learned while building this website.

👉 [Read the full development process](website-development-steps.md) 


---

## 📘 Workshop Instructions

👉 [View workshop instructions](HTML-CSS_Workshop.md) 

---


## ✨ Features 

- Responsive layout for desktop and mobile devices
- Reusable header and footer across all pages
- Recipe cards with clickable navigation
- Contact form with custom styling
- Styled recipe pages with responsive images
- Custom favicon and SVG icons
- Flexbox-based layouts
- Hover effects and interactive navigation

--- 

## 🛠️ Technologies Used 

- HTML5
- CSS3 and Tailwind CSS 4
- Vite 8 (build tool)
- Handlebars (shared navbar/footer and page templates)
- Flexbox
- Media Queries
- SVG Icons
- Git & GitHub
- Vercel (hosting)

---

## 🚀 Running the site locally

```bash
npm install
npm run dev       # generates the recipe pages and starts a local server
npm run check     # checks that every language is complete (also part of build)
npm run build     # checks translations, generates the pages and builds the site into dist/
npm run preview   # serves the built site from dist/
```

---

## 🗂️ Project structure

| Path | What it is |
|---|---|
| `index.html`, `food.html`, `digital.html`, `about.html`, `contact.html` | Hand-written pages |
| `partials/` | Navbar, footer, Digital sub-menu and font link, shared by the pages |
| `recipes.json` | All recipes (the content of every recipe page) |
| `digital-examples.json` | Examples shown on Digital → Examples |
| `digital/` | Digital Adventures sub-pages (Examples, What I do) |
| `categories.json` | All recipe categories |
| `templates/` | Templates for a recipe page and a category page |
| `scripts/generate-recipes.js` | Builds `recipe/*.html`, `categories/*.html` (in every language), `public/sitemap.xml` and `public/robots.txt` from the JSON files |
| `scripts/generate-pages.js` | Copies the pages into `nl/` and `sv/` for the Dutch and Swedish site |
| `scripts/i18n.js` | Languages: loads the translations and the `{{t}}`, `{{#en}}`, `{{route}}` helpers |
| `scripts/check-translations.js` | Checks that every language is complete (`npm run check`) |
| `locales/nl/`, `locales/sv/` | Dutch and Swedish translations of the JSON files (recipes, categories, projects, timeline, place names) |
| `site.config.js` | The site address (sitemap, link previews), the languages, the pages and the menu items |
| `public/images/` | Photos and site images, copied as-is |
| `src/` | JavaScript and CSS |

`recipe/`, `categories/`, `nl/`, `sv/`, `public/sitemap.xml` and `public/robots.txt` are generated on every build and are not stored in Git. Don't edit them by hand.

---

## 🌍 Languages

The site is in English, Dutch and Swedish. English is at the root (`/food.html`), Dutch in `/nl/` (`/nl/food.html`) and Swedish in `/sv/` (`/sv/food.html`). Every page has a language switcher (EN · NL · SV) in the top right corner, which goes to the same page in the other language.

**Text on the pages** (`index.html`, `about.html`, `templates/`, `partials/` …) sits right next to the English, so all three are changed together:

```hbs
<h2>{{t en="Latest recipes" nl="Nieuwste recepten" sv="Senaste recepten"}}</h2>

{{#en}}<p>A longer text, <a href="…">with a link</a>.</p>{{/en}}
{{#nl}}<p>Een langere tekst, <a href="…">met een link</a>.</p>{{/nl}}
{{#sv}}<p>En längre text, <a href="…">med en länk</a>.</p>{{/sv}}
```

- `{{t …}}` is for short text, also inside attributes (`alt="{{t en=… nl=… sv=…}}"`). A number can go in with `{n}`: `{{t en="{n} recipes" nl="{n} recepten" sv="{n} recept" n=recipeCount}}`.
- If a language is missing in `{{t …}}`, the build stops with a message, so a half translated page never goes online.
- Use `{{route 'food.html'}}` for links between pages: it adds `/nl/` or `/sv/` automatically.
- Only edit the pages in the root. `nl/` and `sv/` are copies made on every build.

**Recipes, categories, projects and the timeline** stay in English in their JSON file. The translations are in `locales/nl/` and `locales/sv/`, in a file with the same name, per `slug` (timeline: per `id`). Only the text fields are in there; a field in the translation replaces the English one. For example `locales/sv/categories.json`:

```json
{ "easy": { "title": "Enkla recept", "description": "…" } }
```

- A recipe without a translation is still shown on the Dutch and Swedish site, in English, with a short note. `npm run check` (and the build) list what still needs translating.
- The lists in a translated recipe (ingredients, steps, sections) must have as many lines as in English, otherwise the check stops the build.
- Place and country names on the travel map are in `locales/<language>/places.json`, only where the name is different (Köln, Göteborg).

**For Google**: every page has `<link rel="alternate" hreflang>` tags to its other languages, and `sitemap.xml` lists every page in all three languages, so Google can show Swedish visitors the Swedish page.

---

## 🎨 Colours and themes

The site has three parts, each with its own colour:

| Theme | Used on | Accent | Soft background | Text shade |
|---|---|---|---|---|
| `food` | Food, categories, recipes | `#36976F` | `#E9F7F1` | `#2A7757` |
| `digital` | Digital Adventures | `#E57A9C` | `#F9E9ED` | `#A84E6A` |
| `general` | Home, About, Contact | `#E88742` | `#FFF0E3` | `#B5571A` |

Plus a cream base (`#FFFBF5`) and ink for text (`#2B2A28`).

- The colours are defined once in `src/style.css` (`@theme`). Tailwind turns them into classes such as `bg-food-soft`, `text-digital-strong` or `border-general`.
- Every page sets its theme on the body: `<body data-theme="food">`. The navbar, footer and other shared parts read the matching `--theme-*` variables, so they change colour automatically.
- Use the "strong" shade for headings and links: orange and pink are too light for small text.
- Small labels use the pixel font Pixelify Sans (class `pixel-label`), a nod to the logo. It is loaded from Google Fonts in the head of the pages that use it.

## 🧭 Navigation

- Menu items are listed in `NAV_ITEMS` in `site.config.js`, with a label per language; the navbar and footer both use that list.
- The contact page is a postcard. The profile links on it (the "P.S.") come from `CONTACT_LINKS` in `site.config.js`; a link with an empty `url` is left out. When the form has been sent, `src/postcard.js` stamps a postmark with today's date over the cake stamp.
- A page marks its own menu item with `{{> navbar active="food"}}` (the `key` from `NAV_ITEMS`).
- On small screens the menu collapses behind a Menu button (`src/navigation.js`).

---

## 💻 Adding a digital example

Examples (short clips of effects, details or website projects) appear on `/digital/examples.html`.

1. Put the media file in `public/images/digital/`. A short **MP4 or WebM** is best for effects: it is much smaller than a GIF and plays muted on a loop, just like a GIF. GIF, PNG and JPG also work.
2. Add an entry to `digital-examples.json`:

```json
{
  "title": "Coloured line under the header that follows scrolling",
  "type": "Effect",
  "description": "Two sentences about what it does and why.",
  "media": "scroll-line.mp4",
  "mediaAlt": "A coloured line under a website header grows while scrolling down",
  "tags": ["CSS", "JavaScript"],
  "public": true
}
```

- `type`: a short label, for example `Effect`, `Project` or `Experiment`.
- `public`: only `true` entries are shown. Use `false` to prepare an example while you wait for permission from a company or client.
- Leave out company names and anything that makes a client recognisable until you have permission.

## ✍️ Writing the Digital texts

Text that still has to be written is marked on the page with a dashed box (`class="placeholder-text"`) and in the code with a `TODO (Kristy)` comment. Search for `TODO (Kristy)` to find them all. When a page is finished, remove its `<meta name="robots" content="noindex" />` and add it to `staticPages` in `scripts/generate-recipes.js`, so it appears in the sitemap.

## 🗺️ Adding a place to the travel map

The maps on the About page are drawn from `places.json` by `scripts/generate-maps.js`
every time you run `npm run dev` or `npm run build`.

- **New place on the world map:** add a line to `places`, for example
  `{ "name": "Oslo", "country": "Norway", "lat": 59.91, "lon": 10.75 }`.
  You can find the latitude and longitude by right-clicking a spot in Google Maps.
  The map zooms out by itself if the new place is outside the current view, and the list
  under the map and the country count update automatically.
- **Road trip:** `roadTrip.stops` are the places on the route, in driving order (the route line
  follows this order). `roadTrip.sights` are the places visited along the way. If a sight's
  name overlaps another, add `"label": "left"` (or `"above"`, `"below"`).

The generated files (`partials/map-world.hbs`, `partials/map-roadtrip.hbs`) are not stored in Git.
The coastlines come from [Natural Earth](https://www.naturalearthdata.com/) (public domain).

## 🍳 Adding a recipe

1. Put the photo in `public/images/recipe-photos/`. No photo yet? Leave `image` and `imageAlt` out: the recipe page then shows no photo, the category cards and the home strip show a soft green pixel pattern, and link previews use the green Food image. Add the photo later and it replaces the pattern everywhere.
2. Add an entry to `recipes.json`. The `slug` becomes the address: `"slug": "pancakes"` gives `/recipe/pancakes.html`. Use one or more category slugs from `categories.json` in `"category"`.
3. Add the Dutch and Swedish text under the same slug in `locales/nl/recipes.json` and `locales/sv/recipes.json` (see "Languages"). Write the quantity first in every language (`"250 g bloem"`, `"1 tsk salt"`), so the amount buttons still work.
4. Run `npm run dev` to check it, then commit and push. Vercel builds and publishes it automatically.

A recipe can either have `ingredients` + `steps`, or a `sections` list (for example dough, filling, topping), each with its own `ingredients` and `steps`. Optional fields: `optional`, `storage`, `tip`, `output`. Look at an existing recipe in `recipes.json` for an example of each.

Write the steps as normal sentences: no capitals for linking words like "until" or "into" (older recipes used `UNTIL`, `TOT`, `TILLS`; that was changed in December 2026). Capitals are only used for "OPTIONAL:" at the start of an optional step and for a real warning, like "Do NOT overmix".

Add new recipes at the end of `recipes.json`: the home page shows the newest entries in the "Fresh from the kitchen" strip.

Extra optional fields, all used only when filled in (nothing is guessed):
- `servings`, for example `"servings": 4`: the number of people the recipe is written for. Visitors can then choose their own number of people (see below), and Google gets it as the yield. Fill it in for every new recipe when you know it.
- `prepTime`, `cookTime`, `totalTime`: durations for Google in ISO 8601 format, for example `"PT20M"` (20 minutes) or `"PT1H30M"` (1.5 hours).

Every recipe page gets, without extra work:
- **Recipe data for Google and AI tools** (schema.org Recipe, JSON-LD in the page head), built from the title, photo, ingredients, steps, categories and `output` in `scripts/generate-recipes.js`. Check a page with Google's Rich Results Test after publishing.
- **Choosing the amount** (`src/recipe-tools.js`), which recalculates the number at the start of each ingredient. Write quantities at the start, like `"250 g flour"`, `"1–2 apples"` or `"1/2 tsp salt"`, so they can be scaled. Ingredients without a number ("Pinch of salt") and numbers inside steps or tips stay the same.
  - With `servings`: a **People** stepper (− 4 +, from 1 to 24). Choosing 6 for a recipe for 4 multiplies everything by 1.5. A "recipe is for 4" link goes back. The browser remembers the chosen number per recipe (localStorage), so it opens with that number next time.
  - Without `servings`: **times buttons** (½×, 1×, 2×, 3×), because the page cannot know for how many people the recipe is.
- **Cooking mode**: ingredients and steps become tick boxes, the text gets bigger and the screen stays on (where the browser supports it).

Never change the `slug` of an existing recipe: that changes its address and breaks existing links.

---
  
## 🟩 Site icon (favicon)

The little icon in browser tabs, bookmarks, on phone home screens and next to the site in Google is a white pixel "K" on green.

- The files are in `public/` (`favicon.ico`, `favicon.svg`, `favicon-96.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `site.webmanifest`) and every page links them with `{{> head-icons}}` (`partials/head-icons.hbs`).
- They are made by `node scripts/favicons/generate-favicons.mjs`. The icon is drawn there as a 16×16 pixel grid; change the grid or `CHOSEN` (there is also a cream version with a green, pink and orange edge) and run the script again.
- Google wants an icon of at least 48×48 px (a multiple of 48). It can take days to weeks before Google shows a new icon in search results.

## 🔗 Link previews (LinkedIn, WhatsApp, Facebook)

When someone shares a link to the site, the preview shows a title, a short text and an image. These come from the `og:` and `twitter:` tags in the `<head>`, set by the partial `partials/head-share.hbs`:

```hbs
{{> head-languages}}
{{> head-share title=(t en="About Me" nl="Over mij" sv="Om mig") description=(t en="…" nl="…" sv="…") image="home"}}
```

- `image` picks the preview image: `card` (general pages: big name, readable even as LinkedIn's small thumbnail in a comment), `home` (wider orange version with the full logo, not used now), `food` (green, Food and category pages) or `digital` (pink, Digital pages). Recipe pages use their own photo (`templates/recipe.hbs`).
- The images are `public/images/site/og-card.png`, `og-home.png`, `og-food.png` and `og-digital.png` (1200×627, the size LinkedIn recommends). They are made from `scripts/og-images/compact.html` (og-card) and `scripts/og-images/template.html` (the others). Give a changed image a new file name, so LinkedIn does not keep showing the old one. To change a text or colour, edit `VARIANTS` in that file and run `node scripts/og-images/render.mjs` (needs Playwright: `npx playwright install chromium`).
- LinkedIn remembers a preview for about a week. After changing an image or text, paste the page address into the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) to refresh it.

## 📱 Responsive Design 
The website was tested on different screen sizes and includes responsive CSS using media queries to improve usability on mobile devices and tablets. 




## Editing the timeline ("My path")

The timeline on `digital/what-i-do.html` comes from `timeline.json`. Each item has an `id` (a short unique name, used for the translations in `locales/<language>/timeline.json`), `when`, `title`, `text` and `kind` (`digital` puts it on the pink track, `life` on the orange track). Items are shown in the order of the file, oldest first; the last item is where the two tracks join. Run `npm run dev` and the page updates.

## Adding a website project

Website projects on `digital/examples.html` come from `projects.json`. Add an
object to `projects` with `sector`, `region`, `title`, `summary`, `look`,
`did` (list), `highlight`, `palette` (hex colours), `fonts` and `tags`.
For technical work without a look of its own, leave `look` and `palette` empty
and add `stats`: a list of `{ "before", "after", "label" }` figures, shown in a
browser frame instead of a sketch of the site.
A project can also have an `image` (a screenshot in `public/images/digital`, with
`imageAlt`) and a `link` (for example to the code on GitHub).
Add a `gallery` (a list of `{ "src", "alt" }`) to make the screenshot clickable:
it then opens larger screenshots to browse through (translate the `alt` texts too).
Never put client names or links in it. Set `"public": true` to show it.
Add the Dutch and Swedish text under the same `slug` in `locales/nl/projects.json` and `locales/sv/projects.json`.

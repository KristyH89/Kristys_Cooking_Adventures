# Changelog

All notable changes to this website are listed here, newest first.

## Choose the number of people on a recipe

- Recipes with `servings` in `recipes.json` now have a **People** stepper (− 4 +) instead of the ½×/1×/2×/3× buttons, so you can choose any number from 1 to 24, for example naan for 6 instead of 4. The quantities at the start of the ingredients are recalculated (4 → 6 is ×1.5), in English, Dutch and Swedish.
- A "recipe is for 4" link (also NL/SV) appears when you chose another number, and takes you back.
- The chosen number is remembered per recipe in the browser (localStorage), so a recipe you always make for 6 opens for 6 next time. Without storage (private mode) it simply starts at the recipe's own number.
- Recipes without `servings` keep the times buttons; adding `servings` to them switches them to the stepper.
- For now this is the case for the green vegetable stamppot (6), the slow cooker butter chicken (4) and the herb naan (4).

## New recipe: homemade herb naan

- New recipe "Homemade Herb Naan (Quick Yoghurt Flatbread)" (`homemade-herb-naan`), in English, Dutch and Swedish, in Quick & Easy. The same naan as in the slow cooker butter chicken, as its own recipe for 4, with the baking powder tip.
- Photo `public/images/recipe-photos/homemade-herb-naan.jpg` (Kristy's own photo, cropped to 3:2, resized to 2048 px wide, camera data removed).

## Recipe steps without capitalised words

- In all recipes and all three languages, words like UNTIL/INTO (English), TOT/IN/DOOR (Dutch) and TILLS/TILL/I (Swedish) are now written in normal lower case. Kristy found the capitals looked odd. "OPTIONAL:" (OPTIONEEL, VALFRITT) at the start of a step and real warnings (NOT, NIET, INTE) keep their capitals. The optional-ingredients headings are unchanged.

## New recipe: slow cooker butter chicken with naan

- New recipe "Slow Cooker Butter Chicken with Homemade Naan" (`slow-cooker-butter-chicken-with-naan`), in English, Dutch and Swedish, in the categories Main Dishes and Slow & Special. Kristy's own slow cooker version, based on two recipes she combined: the chicken marinates overnight, the sauce (started in the afternoon, after lunch) with extra vegetables (carrot, courgette, bell pepper, spinach, as much as you like, and optionally up to 75 g rinsed red lentils) cooks low for about 2 hours and is puréed, then the chicken and extra bell pepper go in for about 1 hour. With her homemade yoghurt naan.
- Chicken breast or chicken thigh both work (Kristy used breast). 4 servings. The recipe is written in sections (marinade, sauce, finishing, naan, serving).
- Photo `public/images/recipe-photos/slow-cooker-butter-chicken-with-naan.jpg` (Kristy's own photo, empty table on the sides cropped off, resized to 2048 px wide, camera data removed).
- Tip for making the naan without self-raising flour: plain flour with about 1 tsp (4–5 g) baking powder per 100 g, the ratio Dr. Oetker gives (1½ tsp per 150 g).
- A recipe can now go online before its photo is ready: leave `image` out of `recipes.json` and the category cards and home strip show a soft green pixel pattern (`.recipe-nophoto` in `src/style.css`).

## New recipe: green vegetable stamppot

- New recipe "Green Vegetable Stamppot with Sausage" (`green-vegetable-stamppot`), in English, Dutch and Swedish, in the categories Easy Recipes and Main Dishes. Kristy's own version: a stamppot for using up leftover green vegetables, mashed with herb cream cheese and the potato cooking water (or milk and butter), with any sausage you like.
- About 6 servings, 15 minutes preparation and 25 minutes cooking.
- Photo `public/images/recipe-photos/green-vegetable-stamppot.jpg` (Kristy's own photo, resized to 2048 px wide, camera data removed).

## Site icon (favicon)

- New site icon: a white pixel "K" on green, in all sizes (16 to 512 px, `.ico`, SVG, Apple touch icon, web manifest). Google showed a grey globe next to the site because the old icon (`fork-knife.png`, 50×50) is not a multiple of 48 px.
- All pages get the icon links from `partials/head-icons.hbs`; the files are made by `scripts/favicons/generate-favicons.mjs`.

## Readable link preview for the general pages

- Home, About and Contact now use a compact preview image (`og-card.png`): fork and knife with "Kristy's Creative Adventures" in big letters, green and pink pixel blocks at the sides. LinkedIn shows a link in a comment as a small thumbnail, where the full logo was too small to read. The new file name also makes LinkedIn fetch it fresh.

## Link preview images

- New preview images for sharing links on LinkedIn, WhatsApp, Facebook and X: the logo with the tagline on a cream card, with pixel blocks in green, pink and orange. Three versions: general (orange, Home, About, Contact), Food (green, Food and category pages) and Digital (pink, the Digital pages). Before, LinkedIn cropped the wide logo, so only part of "Creative" was visible.
- All pages except recipes and the 404 page now get the same set of preview tags from one partial (`partials/head-share.hbs`), including image size and alt text. About and the Digital pages had no preview tags before. Recipes keep their own photo.
- The images are made from `scripts/og-images/template.html` with `scripts/og-images/render.mjs`, see the README.

## Photo of Kristy on the About page

- The About intro now has a photo of Kristy in her kitchen, in a tilted white frame with an orange shadow: next to the text on desktop, above it on phones. Alt text and a short caption (the recipe book was a farewell gift from former colleagues) in English, Dutch and Swedish.
- The photo (`public/images/site/about-kristy.jpg`, 800×1372) shows Kristy with her "Restaurant Kristy's" apron and an oven dish. The recipe book she holds (with photos of other people's children) is fully replaced by a photo of the book's own front cover ("Menu Kaart Kristy's"), fitted in perspective, and the fridge with photos is cropped off, so none of those pixels are in the file. Keep it that way if the photo is replaced.

## Contact page as a postcard (redesign/contact-postcard)

- The contact page is now a postcard with an airmail edge in the green, pink and orange of the site: a handwritten note on the left, the midsummer cake as a stamp and the form on address lines on the right. After sending, a postmark with the date is stamped over it.
- Links to Kristy's LinkedIn and GitHub on the card (`CONTACT_LINKS` in `site.config.js`).
- The page text and the description for search engines now cover both recipes and digital work, in English, Dutch and Swedish. The Formspree form and its fields are unchanged.

## Screenshot gallery for projects (redesign/project-gallery)

- The Fly Orange screenshot is now clickable: it opens a gallery with four larger screenshots (chat assistant, available flights, booking a round trip, the whole home page). Browse with the arrows or the arrow keys, close with Escape, the close button or a click outside. Captions in English, Dutch and Swedish.
- Projects can have a `gallery` (list of `{ src, alt }`); `src/gallery.js` handles it.
## Fly Orange course project (redesign/fly-orange)

- New project on Digital → Examples: Fly Orange, Kristy's flight booking site with an AI assistant from her Full Stack course, shown with a screenshot and a link to the code on GitHub, in English, Dutch and Swedish.
- Projects can now have an `image` (a screenshot in a browser frame) and a `link`.
## Help block as a terminal (redesign/help-terminal)

- "How I can help" on the Digital overview is now a terminal window instead of a grid of boxes: `help` is typed, and each of the five topics opens like printed output (one at a time, works without JavaScript), ordered from people to technology.
## How I can help (redesign/how-i-can-help)

- New block on the Digital overview page: five areas Kristy can help with. Systems and applications, explaining technology and training, and development, data and troubleshooting weigh as much as websites and SEO. With a button to Contact, in English, Dutch and Swedish.
## More general projects intro (redesign/general-projects-intro)

- The intro above the website projects on Digital → Examples no longer names the company where Kristy did her internship, in all three languages.
- The agency project no longer says it is the website of the company where Kristy works. The internship stays in the timeline.

## Technical improvements for the agency (redesign/agency-improvements)

- New project on Digital → Examples: behind-the-scenes improvements to the website of the agency where Kristy works (lighter images and video, measuring contact requests, Search Console, SEO metadata, English version, layout checks). Kept anonymous, no layout or client details.
- Projects can now have `stats` (before → after figures), shown in a browser frame instead of a site sketch. The design note is hidden when a project has no `look`.
- Dutch and Swedish translations in `locales/nl` and `locales/sv`.

## Three languages: English, Dutch and Swedish (redesign/languages)
- The whole site now exists in English (root), Dutch (`/nl/`) and Swedish (`/sv/`): all pages, the menu and footer, all 24 recipes, the categories, the website projects, the timeline and the travel map.
- Language switcher (EN · NL · SV) in the top right corner of the logo bar, linking to the same page in the other language.
- Text on the pages sits next to the English with `{{t en=… nl=… sv=…}}` and `{{#en}}…{{/en}}` blocks; data translations live in `locales/nl/` and `locales/sv/` (`scripts/i18n.js`).
- Every page has `hreflang` tags and a canonical link; `sitemap.xml` lists all pages in all three languages (111 addresses).
- `npm run check` (part of the build) checks that every language is complete. A recipe without a translation is shown in English with a short note.
- The recipe tools (amount buttons, cooking mode) speak the language of the page, and scale "Rasp van …" / "Rivet skal av …" too.
- Food page: the category cards are now generated from `categories.json` (new field `image`). Timeline items got an `id`.

## New tagline (redesign/new-tagline)
- Kristy's updated logo with the tagline "Mixing flavours, ideas & technology" (was "From Kitchen Creations to Digital Adventures"). White background made transparent and the edges trimmed; header image size updated.

## Visitor statistics (redesign/analytics)
- Vercel Web Analytics added (`@vercel/analytics`, `inject()` in `src/main.js`). It counts visitors and page views without cookies or personal data, so no cookie banner is needed. Turn it on in the Vercel project under Analytics; the numbers show up there.

## Digital and About in search results (redesign/indexing)
- Removed `noindex` from `digital.html`, `digital/examples.html`, `digital/what-i-do.html` and `about.html`, so Google may show them.
- Added those four pages to `staticPages` in `scripts/generate-recipes.js`, so they are listed in sitemap.xml.

## New address – live 30 November 2026 (pull requests #18, #19, #20)
- The site moves to https://kristys-creative-adventures.vercel.app. `SITE_URL` in `site.config.js` now points there, so sitemap.xml, robots.txt, canonical/Open Graph tags and the recipe structured data use the new address.
- `vercel.json` sends every visit to the old address (kristys-cooking-adventures.vercel.app) to the same page on the new one, with a permanent (308) redirect. Old links, bookmarks and search results keep working.
- Search Console verification tag for the new address added next to the old one.

## Digital overview cards, second round (redesign/overview-cards)
- Cards are bigger, with pixel-stepped corners instead of plain rectangles, and a hard pink shadow that grows on hover.
- The portrait now sits in a nearly square, slightly tilted browser window, so it is much less zoomed in. At rest the drawing covers most of it, with the scan line near the right edge. On hover the line sweeps across to show the photo.

## Food dropdown and About tweaks (redesign/food-menu)
- "Food" in the main menu now opens a list of all categories on hover or keyboard focus, with a small pixel arrow that flips when open. On phones the arrow button opens the list under Food. Escape and clicking elsewhere close it. The categories come from categories.json (`navItemsWithCategories` in site.config.js), so a new category shows up automatically, on recipe and category pages too.
- About: more space between the intro and the kitchen/creative band, and the kitchen photo is now the strawberry cheesecake.

## Website projects on Digital examples (redesign/projects)
- New `projects.json` with one entry per website: type of business, region, look and feel (colour swatches + fonts), what I did and a favourite detail. Client names and links are deliberately left out.
- New "Websites I built" section on `digital/examples.html`, generated from that file. Only entries with `"public": true` are shown.
- Every project is a numbered "chapter" in the colours of that website, alternating left and right: a tilted visual (a small CSS sketch of the site, or a live demo/video) with a pinned design note (colours, fonts, look), next to the story (what I did, favourite detail).
- The drawing-to-photo demo now sits with the precision engineering project and the scroll timeline video with the measurement lab, instead of separately at the top.
- Sheet metal manufacturer added (gold and graphite, cut-edge details). WPML translation work mentioned where it applies.

## Unreleased (branch `redesign/digital-overview`)

### Fixed
- Digital overview: the two links to Examples and What I do had no styling, so their texts ran into each other. They are now two cards side by side (stacked on phones), in the pixel style with a hard pink shadow. The Examples card shows a small browser window with the drawing-to-photo portrait (the scan line moves on hover); the What I do card shows the topics as pixel labels.

### Changed
- Digital overview intro: a photo of Kristy's own workspace (two screens and a laptop) in pink duotone behind the text, under a soft pink wash (`public/images/site/digital-workspace-pink.jpg`). The poster on the wall is cropped out, because it is someone else's artwork.
- Home: the Digital side of the Cooking/Digital band now shows a close-up of a pink coding desk with Kristy's own water bottle (made by Kristy with AI, `public/images/site/home-digital-desk.jpg`) instead of the plain pixel pattern. A pink pixel landscape (`public/images/site/digital-pixel-banner.jpg`) is kept as an alternative.

## Unreleased (branch `redesign/home-background`)

### Changed
- Home: the welcome section now has a picture of a windmill in a tulip field behind it (made by Kristy with AI), under a light orange layer so the text stays readable (`public/images/site/home-windmill-tulips.jpg`, about 210 kB). Replaces the light orange dotted background.
- Home: the welcome text now says Kristy is Dutch and lives in Sweden, with recipes from Dutch classics to Swedish favourites.
- Home: more space between the welcome section and the Cooking/Digital band.
- Home: the small label above the welcome title says "Hoi · Hej · Hi!" (Dutch, Swedish, English) instead of a second "welcome".

## Unreleased (branch `redesign/recipe-extras`)

Extras for the recipes, and a page for lost visitors.

### Added
- `404.html`: a "page not found" page in the pixel style, with a big pixel 404, loose green and pink pixels, and three ways back (Home, Cooking, Digital). Vercel shows it automatically for addresses that do not exist; it has `noindex`.
- Recipe data for Google and AI tools: every recipe page has schema.org Recipe JSON-LD with name, photo, description, author, category, ingredients and steps (sections become HowToSection). Built in `scripts/generate-recipes.js`; only real data from `recipes.json` is used.
- Amount buttons (½×, 1×, 2×, 3×) on every recipe, which recalculate the quantities at the start of the ingredients, including ranges and fractions (`src/recipe-tools.js`).
- Cooking mode on every recipe: tick off ingredients and steps, bigger text, and the screen stays on via the Screen Wake Lock API where the browser supports it.
- Optional recipe fields `servings`, `prepTime`, `cookTime` and `totalTime` (documented in the README).

## Unreleased (branch `redesign/timeline`)

Kristy's own path on the What I do page.

### Added
- "My path" timeline on `digital/what-i-do.html`, from her first CU2 page to web development today. Data in `timeline.json`. Two tracks of pixel blocks, orange for study, work and life and pink for digital, run side by side and step together into one line at "Now". The tracks light up while scrolling and each moment comes forward when reached (`src/timeline.js`); without JavaScript or with reduced motion everything is shown at once.
- What I do: Kristy's own intro and texts for all five topics (websites, design and usability, SEO, GEO, experiments), with pixel bullets and a link to the examples. Client names are left out.
- Examples: Kristy's own explanation of the drawing-to-photo effect (made for a technical company, drawings created with AI, a scanning line).
- Numbers in the pixel font are now clearly readable: digits come from Tiny5 (only 0–9 are downloaded), because the "5" of Pixelify Sans looked like an "S".
- Coloured scrollbar in the colour of each page: orange on general pages, green on Cooking, pink on Digital (`src/style.css`).
- "From user to key user": her experience as Centric key user, with the skills it taught her.

## Unreleased (branch `redesign/home-filmstrip`)

Try-out: the latest recipes as a filmstrip.

### Changed
- Home: "Latest recipes" is now one sideways row (scroll or swipe) with the 8 newest recipes instead of a grid of 3. Each card shows the photo, the category and the title; the last card links to all recipes.
- Arrow buttons next to the heading on screens with a mouse (`src/filmstrip.js`); they grey out at the start and end.
- `latestRecipes` in `vite.config.js` now holds 8 recipes, each with its category name.

## Unreleased (branch `redesign/home-split`)

Try-out: the two cards on the home page become one split band.

### Changed
- Home: Cooking (green, with the photo slider) and Digital (pink, with pixels) now form one full-width band with an "or" badge on the dividing line. On wide screens the side you hover or focus grows and the other side makes room; on phones the halves are stacked.
- About: the kitchen and creative cards become the same full-width band (`.split--static`): both halves stay equally wide, the text never fades, the Cooking half has a photo with a green wash and the halves are joined by an "&" badge. The text itself is unchanged.
- The old `.door` and `.about-card` styles are replaced by `.split` styles in `src/style.css`. All links, the recipe/category counts and the photo slider are unchanged.

## Unreleased (branch `redesign/new-logo`)

New name and logo: Kristy's Creative Adventures.

### Changed
- Kristy's new logo in the header (`public/images/site/logo-creative-adventures.png`) and as the share image on the home page.
- Site name in page titles, social media tags and the footer is now "Kristy's Creative Adventures". The web address (Vercel link) is unchanged for now.
- Home page description now mentions both cooking and digital.

## Unreleased (branch `redesign/examples`)

The first examples on Digital Adventures.

### Added
- Live demo on `digital/examples.html`: Kristy's portrait starts as a technical drawing; on hover a pink line sweeps across and reveals the photo. On touch screens it follows the scroll position (scroll-driven animation, with `src/drawing-reveal.js` as fallback).
- Effect clip in `digital-examples.json`: a timeline that fills in while scrolling.

## Unreleased (branch `redesign/about`)

The About page, with self-made travel maps.

### Added
- `about.html` with Kristy's text: intro, kitchen and creative cards (green and pink), travels, professional background and a closing with a link to Contact.
- World map with a dot for every place in `places.json`, and a road trip map of the US West with the route, its stops and sights.
- `scripts/generate-maps.js`, which draws both maps as inline SVG at build time (d3-geo, Natural Earth data via world-atlas). No map code runs in the browser.
- A list of all places under the map, for small screens and screen readers.

### Changed
- `npm run generate` (and so `dev` and `build`) now also draws the maps.

## Unreleased (branch `redesign/digital`)

Phase 5 of the redesign: the structure of Digital Adventures. The texts and examples are still to come.

### Added
- Pink sub-menu on the Digital pages: Overview, Examples, What I do.
- `digital/examples.html`, filled from `digital-examples.json` (GIF, image or video per example, with a `public` switch).
- `digital/what-i-do.html` with five topics and marked placeholders for the text.
- `partials/fonts.hbs` for the Google Fonts link.

### Changed
- `digital.html` is now an overview page linking to the two sub-pages.

## Unreleased (branch `redesign/home`)

Phase 3 of the redesign: the new home page and the contact page.

### Added
- Two equal entry cards on the home page: Cooking Adventures (green, with the photo slider) and Digital Adventures (pink).
- "Latest recipes" section, filled automatically from the end of `recipes.json`.
- Pixel accent font (Pixelify Sans) for small labels.

### Changed
- Home page restyled in the orange (general) theme, with a cream base. The full-stack text is gone; "From Ingredients to Happiness" stays.
- Contact page restyled in the orange theme with a two-column layout. The form itself is unchanged.

## Unreleased (branch `redesign/theme-and-navigation`)

Phase 2 of the redesign: colour themes and the new menu. Recipe pages and the Food section keep their green look.

### Added
- Colour palette and three page themes (`food`, `digital`, `general`) in `src/style.css`.
- New menu: Home, Food, Digital, About, Contact, with the current page underlined.
- Mobile menu behind a Menu button on screens below 768px.
- Placeholder pages `digital.html` (pink) and `about.html` (orange), hidden from search engines until they have content.

### Changed
- Navbar and footer follow the page theme: home and contact are orange, food pages stay green.
- The logo links to the home page.
- Menu items are defined once in `site.config.js`.

## Phase 1 – merged 26 November 2026 (pull request #2)

The first phase of the redesign: fixes and clean-up. The site looks the same, except for the home page changes listed below. All recipe and category URLs are unchanged.

### Fixed
- `sitemap.xml` is now published on the live site (it returned a 404) and lists the Vercel address instead of the old GitHub Pages address.
- Link previews (Open Graph / Twitter tags) now use the Vercel address.
- A photo in the home page slider was broken because of a typo in the file name.

### Added
- `robots.txt`, pointing search engines to the sitemap.
- Meta description and Open Graph tags on category pages.
- `site.config.js`: one place for the site address.
- README sections on running the site, the project structure and adding a recipe.

### Changed
- Adding a recipe no longer requires editing `vite.config.js`; pages are read from `recipes.json` and `categories.json`.
- `npm run dev` now also generates the recipe pages first.
- Generated pages (`recipe/`, `categories/`, sitemap, robots) are no longer stored in Git.
- `vercel.json` sets the build command and output folder explicitly.

### Removed
- Learning Goals table and the full-stack developer intro on the home page.
- The `docs/` folder and GitHub Pages configuration (the site is only hosted on Vercel).
- Debug logging and unused files from the Vite starter template.

## Before the redesign

The state of the site before the redesign is tagged `v1-cooking-adventures`.

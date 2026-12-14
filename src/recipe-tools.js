// Recipe tools on every recipe page (templates/recipe.hbs):
//
// 1. Amount: recalculates the quantities at the start of each ingredient,
//    such as "250 g flour" or "1–2 apples". Ingredients without a number
//    ("Pinch of salt") stay as they are.
//    - When a recipe has "servings" in recipes.json, you choose the number
//      of people with − and + (1 to MAX_PEOPLE). The page remembers your
//      choice per recipe in this browser (localStorage), so a naan you
//      always make for 6 opens for 6 next time.
//    - Without "servings", there are times buttons (½×, 1×, 2×, 3×).
// 2. Cooking mode: ingredients and steps can be ticked off, the text gets
//    a bit bigger, and the screen stays on (Screen Wake Lock API) so it
//    does not go dark with flour on your hands.

// A quantity: "1½", "1/2", "1.5", "1,5", "250" or "½".
const FRACTIONS = { '½': 1 / 2, '¼': 1 / 4, '¾': 3 / 4, '⅓': 1 / 3, '⅔': 2 / 3, '⅛': 1 / 8, '⅜': 3 / 8 };
const QTY = String.raw`\d+\s*[½¼¾⅓⅔⅛⅜]|\d+\s*\/\s*\d+|\d+(?:[.,]\d+)?|[½¼¾⅓⅔⅛⅜]`;
// Optional "±" / "~" or "Zest of " (also in Dutch and Swedish) before the
// number, then a number, optionally a range ("1–2", "400-500").
const LEADING = new RegExp(
  String.raw`^((?:[±~]\s*)|(?:(?:Zest|Juice) of\s+)|(?:(?:Rasp|Sap) van\s+)|(?:(?:Rivet skal|Saft) av\s+))?(${QTY})(\s*[–-]\s*(${QTY}))?`,
);

// Texts for the buttons and notes, in the language of the page. They come
// from data-text-... attributes in templates/recipe.hbs.
const text = (tools, name) => tools.dataset[name] || '';

function parseQty(text) {
  const t = text.replace(/\s+/g, '');
  const mixed = t.match(/^(\d+)([½¼¾⅓⅔⅛⅜])$/);
  if (mixed) return Number(mixed[1]) + FRACTIONS[mixed[2]];
  if (FRACTIONS[t]) return FRACTIONS[t];
  const frac = t.match(/^(\d+)\/(\d+)$/);
  if (frac) return Number(frac[1]) / Number(frac[2]);
  return Number(t.replace(',', '.'));
}

function formatQty(value) {
  if (value >= 10) return String(Math.round(value));
  const whole = Math.floor(value);
  const rest = value - whole;
  for (const [glyph, part] of Object.entries(FRACTIONS)) {
    if (Math.abs(rest - part) < 0.04) return whole ? `${whole}${glyph}` : glyph;
  }
  if (rest < 0.04) return String(whole);
  if (rest > 0.96) return String(whole + 1);
  return String(Math.round(value * 10) / 10);
}

export function scaleIngredient(text, factor) {
  if (factor === 1) return text;
  const match = text.match(LEADING);
  if (!match) return text;
  const [whole, prefix = '', from, range, to] = match;
  let scaled = prefix + formatQty(parseQty(from) * factor);
  if (range) scaled += '–' + formatQty(parseQty(to) * factor);
  return scaled + text.slice(whole.length);
}

// Shared by both ways of choosing an amount: scale every ingredient and
// show the "baking times stay the same" note when the amount changed.
function applyFactor(tools, items, factor) {
  items.forEach((item) => { item.textContent = scaleIngredient(item.dataset.original, factor); });
  const note = tools.querySelector('[data-tools-note]');
  if (factor !== 1) note.dataset.amount = text(tools, 'textAmountNote');
  else delete note.dataset.amount;
  renderNote(note);
}

const MAX_PEOPLE = 24;

// Remembering the number of people may fail (private mode, storage off);
// the stepper then simply starts at the recipe's own number.
const storage = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* ignore */ } },
  remove(key) { try { localStorage.removeItem(key); } catch { /* ignore */ } },
};

function setupPeople(tools, items, base) {
  const count = tools.querySelector('[data-servings-count]');
  const [less, more] = tools.querySelectorAll('[data-servings-change]');
  const reset = tools.querySelector('[data-servings-reset]');
  const key = `kca:servings:${tools.dataset.recipeSlug}`;
  reset.textContent = `↺ ${text(tools, 'textOriginal').replace('{n}', base)}`;

  const set = (people, remember = true) => {
    const n = Math.min(MAX_PEOPLE, Math.max(1, people));
    count.textContent = String(n);
    less.disabled = n <= 1;
    more.disabled = n >= MAX_PEOPLE;
    reset.hidden = n === base;
    if (remember) {
      if (n === base) storage.remove(key);
      else storage.set(key, String(n));
    }
    applyFactor(tools, items, n / base);
  };

  less.addEventListener('click', () => set(Number(count.textContent) - 1));
  more.addEventListener('click', () => set(Number(count.textContent) + 1));
  reset.addEventListener('click', () => set(base));

  const saved = Number(storage.get(key));
  set(saved >= 1 ? saved : base, false);
}

function setupTimes(tools, items) {
  const chips = [...tools.querySelectorAll('[data-scale]')];
  const choose = (factor) => {
    chips.forEach((chip) => chip.setAttribute('aria-pressed', String(Number(chip.dataset.scale) === factor)));
    applyFactor(tools, items, factor);
  };
  chips.forEach((chip) => chip.addEventListener('click', () => choose(Number(chip.dataset.scale))));
  choose(1);
}

function setupAmount(tools, recipe) {
  const items = [...recipe.querySelectorAll('[data-ingredient]')];
  items.forEach((item) => { item.dataset.original = item.textContent.trim(); });

  const base = Number(tools.dataset.servings) || 0;
  if (base) setupPeople(tools, items, base);
  else setupTimes(tools, items);
}

// The note line under the tools can hold two messages at once.
function renderNote(note) {
  const text = [note.dataset.amount, note.dataset.cooking].filter(Boolean).join(' ');
  note.textContent = text;
  note.hidden = !text;
}

function setupCookingMode(tools, recipe) {
  const toggle = tools.querySelector('[data-cook-toggle]');
  const label = tools.querySelector('[data-cook-text]');
  const note = tools.querySelector('[data-tools-note]');
  const checkables = [...recipe.querySelectorAll('[data-ingredient], [data-step]')];
  let wakeLock = null;
  let cooking = false;

  const keepScreenOn = async () => {
    if (!('wakeLock' in navigator)) return false;
    try {
      wakeLock = await navigator.wakeLock.request('screen');
      return true;
    } catch {
      return false;
    }
  };

  const setChecked = (item, checked) => {
    item.classList.toggle('is-checked', checked);
    item.setAttribute('aria-checked', String(checked));
  };

  const start = async () => {
    cooking = true;
    recipe.classList.add('is-cooking');
    toggle.setAttribute('aria-pressed', 'true');
    label.textContent = text(tools, 'textCookStop');
    checkables.forEach((item) => {
      item.setAttribute('role', 'checkbox');
      item.setAttribute('tabindex', '0');
      item.setAttribute('aria-checked', String(item.classList.contains('is-checked')));
    });
    const on = await keepScreenOn();
    note.dataset.cooking = text(tools, on ? 'textCookOn' : 'textCookNoLock');
    renderNote(note);
  };

  const stop = () => {
    cooking = false;
    recipe.classList.remove('is-cooking');
    toggle.setAttribute('aria-pressed', 'false');
    label.textContent = text(tools, 'textCookStart');
    checkables.forEach((item) => {
      setChecked(item, false);
      item.removeAttribute('role');
      item.removeAttribute('tabindex');
      item.removeAttribute('aria-checked');
    });
    wakeLock?.release();
    wakeLock = null;
    delete note.dataset.cooking;
    renderNote(note);
  };

  toggle.addEventListener('click', () => (cooking ? stop() : start()));

  recipe.addEventListener('click', (event) => {
    const item = cooking && event.target.closest('[data-ingredient], [data-step]');
    if (item) setChecked(item, !item.classList.contains('is-checked'));
  });

  recipe.addEventListener('keydown', (event) => {
    const item = cooking && event.target.closest('[data-ingredient], [data-step]');
    if (item && (event.key === ' ' || event.key === 'Enter')) {
      event.preventDefault();
      setChecked(item, !item.classList.contains('is-checked'));
    }
  });

  // The browser lets go of the screen lock when you switch tabs or apps;
  // ask for it again when you come back while still cooking.
  document.addEventListener('visibilitychange', () => {
    if (cooking && document.visibilityState === 'visible') keepScreenOn();
  });
}

export function setupRecipeTools() {
  const tools = document.querySelector('[data-recipe-tools]');
  const recipe = document.querySelector('[data-recipe]');
  if (!tools || !recipe) return;

  tools.hidden = false;
  setupAmount(tools, recipe);
  setupCookingMode(tools, recipe);
}

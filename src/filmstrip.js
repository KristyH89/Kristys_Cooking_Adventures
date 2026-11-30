// Arrow buttons for the "Latest recipes" filmstrip on the home page.
// Scrolling and swiping work without this file; it only makes the
// buttons move the strip by roughly one screen of cards and greys
// them out at the start and end.

export function setupFilmstrip() {
  const strip = document.querySelector('[data-filmstrip]');
  if (!strip) return;

  const prev = document.querySelector('[data-filmstrip-prev]');
  const next = document.querySelector('[data-filmstrip-next]');
  if (!prev || !next) return;

  const step = () => strip.clientWidth * 0.8;

  prev.addEventListener('click', () => strip.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => strip.scrollBy({ left: step(), behavior: 'smooth' }));

  const update = () => {
    prev.disabled = strip.scrollLeft <= 2;
    next.disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2;
  };

  strip.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

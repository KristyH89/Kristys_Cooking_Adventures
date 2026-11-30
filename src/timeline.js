// Scroll effect for the timeline on digital/what-i-do.html.
// The coloured line grows with the scroll position (the point where the
// middle of the screen is), and each item gets .is-reached once the line
// has passed its dot. Scrolling back up empties the line again.
// Without JavaScript, or with reduced motion, everything is shown at once.

export function setupTimeline() {
  const timeline = document.querySelector('[data-timeline]');
  if (!timeline) return;

  const items = [...timeline.querySelectorAll('.timeline__item')];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    timeline.style.setProperty('--timeline-progress', 1);
    items.forEach((item) => item.classList.add('is-reached'));
    return;
  }

  timeline.classList.add('timeline--js');
  let ticking = false;

  const update = () => {
    ticking = false;
    const box = timeline.getBoundingClientRect();
    const reach = window.innerHeight * 0.6; // line ends a bit below the middle
    const progress = Math.min(1, Math.max(0, (reach - box.top) / box.height));
    timeline.style.setProperty('--timeline-progress', progress.toFixed(4));

    const lineEnd = box.top + progress * box.height;
    items.forEach((item) => {
      const dot = item.querySelector('.timeline__dot').getBoundingClientRect();
      item.classList.toggle('is-reached', dot.top + dot.height / 2 <= lineEnd + 1);
    });
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
}

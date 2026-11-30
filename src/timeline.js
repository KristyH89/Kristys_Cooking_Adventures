// Scroll effect for the "My path" timeline on digital/what-i-do.html.
// Both pixel tracks light up as far as the scroll position (a bit below the
// middle of the screen), and each moment gets .is-reached once the light has
// passed its dot. The tracks stop where the last item (the merge) starts.
// Scrolling back up dims everything again. Without JavaScript, or with
// reduced motion, everything is shown at once.

export function setupTimeline() {
  const timeline = document.querySelector('[data-timeline]');
  if (!timeline) return;

  const items = [...timeline.querySelectorAll('.timeline__item')];
  const merge = timeline.querySelector('.timeline__item--merge');

  const setLanesEnd = () => {
    if (merge) timeline.style.setProperty('--lanes-end', `${merge.offsetTop}px`);
  };
  setLanesEnd();

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  timeline.classList.add('timeline--js');
  let ticking = false;

  const update = () => {
    ticking = false;
    const box = timeline.getBoundingClientRect();
    const reach = window.innerHeight * 0.6 - box.top;
    timeline.style.setProperty('--fill', `${Math.max(0, reach)}px`);

    items.forEach((item) => {
      const dot = item.querySelector('.timeline__dot');
      const dotMiddle = item.offsetTop + dot.offsetTop + dot.offsetHeight / 2;
      item.classList.toggle('is-reached', dotMiddle <= reach);
    });
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    setLanesEnd();
    onScroll();
  });
  update();
}

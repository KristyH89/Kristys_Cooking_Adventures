// Mobile menu: opens and closes the main navigation on small screens.
// The markup lives in partials/navbar.hbs, the styling in src/style.css.

export function setupNavigation() {
  const nav = document.querySelector('.site-nav');
  const toggle = nav?.querySelector('.site-nav__toggle');
  if (!nav || !toggle) return;

  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // Dropdowns (Food categories). Hover and keyboard focus open them with
  // CSS on desktop; the arrow button opens them on click and on phones.
  const subItems = [...nav.querySelectorAll('.site-nav__item--sub')];
  const setSubOpen = (item, open) => {
    item.classList.toggle('is-sub-open', open);
    item.querySelector('.site-nav__sub-toggle')?.setAttribute('aria-expanded', String(open));
  };

  subItems.forEach((item) => {
    const subToggle = item.querySelector('.site-nav__sub-toggle');
    subToggle?.addEventListener('click', () => {
      const open = !item.classList.contains('is-sub-open');
      subItems.forEach((other) => setSubOpen(other, false));
      setSubOpen(item, open);
    });
    // Close a click-opened dropdown when focus leaves it.
    item.addEventListener('focusout', (event) => {
      if (!item.contains(event.relatedTarget)) setSubOpen(item, false);
    });
  });

  // Close a dropdown when clicking anywhere else on the page.
  document.addEventListener('click', (event) => {
    subItems.forEach((item) => {
      if (!item.contains(event.target)) setSubOpen(item, false);
    });
  });

  // Close with the Escape key and return focus to the button.
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const openSub = subItems.find((item) => item.classList.contains('is-sub-open') || item.matches(':focus-within'));
    if (openSub) {
      setSubOpen(openSub, false);
      openSub.querySelector('.site-nav__sub-toggle')?.focus();
      openSub.classList.add('is-sub-closed');
      return;
    }
    if (nav.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  // After Escape the dropdown stays closed until the mouse leaves or
  // focus moves on, even though it is still hovered/focused.
  subItems.forEach((item) => {
    const reset = () => item.classList.remove('is-sub-closed');
    item.addEventListener('mouseleave', reset);
    item.addEventListener('focusout', (event) => {
      if (!item.contains(event.relatedTarget)) reset();
    });
  });
}

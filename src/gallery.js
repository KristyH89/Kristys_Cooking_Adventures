// Screenshot galleries for projects on digital/examples.html.
// A screenshot with data-gallery-open="<dialog id>" opens a <dialog> with
// all screenshots of that project, one at a time. Previous/next buttons and
// the arrow keys browse through them; Escape (native) or the close button
// or a click on the dark backdrop closes it.

export function setupGalleries() {
  document.querySelectorAll('[data-gallery-open]').forEach((trigger) => {
    const dialog = document.getElementById(trigger.dataset.galleryOpen);
    if (!dialog || typeof dialog.showModal !== 'function') return;

    const slides = [...dialog.querySelectorAll('.gallery__slide')];
    const count = dialog.querySelector('.gallery__count');
    let index = 0;

    const show = (i) => {
      index = (i + slides.length) % slides.length;
      slides.forEach((slide, n) => { slide.hidden = n !== index; });
      dialog.querySelector('.gallery__frame').scrollTop = 0;
      if (count) count.textContent = `${index + 1} / ${slides.length}`;
    };

    trigger.addEventListener('click', () => {
      show(0);
      dialog.showModal();
    });

    dialog.querySelector('[data-gallery-prev]')?.addEventListener('click', () => show(index - 1));
    dialog.querySelector('[data-gallery-next]')?.addEventListener('click', () => show(index + 1));
    dialog.querySelector('[data-gallery-close]')?.addEventListener('click', () => dialog.close());

    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') show(index - 1);
      if (event.key === 'ArrowRight') show(index + 1);
    });

    // A click on the backdrop (outside the content) closes the dialog
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener('close', () => trigger.focus());
  });
}

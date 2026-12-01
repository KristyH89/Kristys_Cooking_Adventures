// Contact page as a postcard (contact.html).
// When the Formspree form has been sent, its success message
// ([data-fs-success]) becomes visible. Then the card gets the class
// "is-sent", which stamps the postmark over the cake stamp (see .postcard
// in src/style.css), with today's date in the language of the page.

export function setupPostcard() {
  const card = document.querySelector('[data-postcard]');
  const success = card?.querySelector('[data-fs-success]');
  if (!card || !success) return;

  const date = card.querySelector('[data-postmark-date]');

  const isShown = () =>
    success.hasAttribute('data-fs-active') || getComputedStyle(success).display !== 'none';

  const stamp = () => {
    if (card.classList.contains('is-sent') || !isShown()) return;
    if (date) {
      date.textContent = new Date()
        .toLocaleDateString(document.documentElement.lang || 'en', { day: '2-digit', month: 'short', year: 'numeric' })
        .toUpperCase();
    }
    card.classList.add('is-sent');
  };

  new MutationObserver(stamp).observe(success, { attributes: true });
}

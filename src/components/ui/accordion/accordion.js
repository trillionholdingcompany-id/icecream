/**
 * Accordion component — powers the FAQ section.
 * Usage: initAccordion('.faq-accordion') after the markup is in the DOM.
 * Clicking a row expands it and collapses any other open row.
 */
export function initAccordion(rootSelector) {
  const root = document.querySelector(rootSelector);
  if (!root) return;

  const rows = root.querySelectorAll('.accordion-row');

  rows.forEach((row) => {
    const trigger = row.querySelector('.accordion-trigger');
    const panel = row.querySelector('.accordion-panel');

    trigger.addEventListener('click', () => {
      const isOpen = row.classList.contains('is-open');

      rows.forEach((r) => {
        r.classList.remove('is-open');
        r.querySelector('.accordion-panel').style.maxHeight = null;
        r.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        row.classList.add('is-open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

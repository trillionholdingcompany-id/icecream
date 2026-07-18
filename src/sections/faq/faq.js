import faqData from '@data/faq.json';
import { initAccordion } from '@components/ui/accordion/accordion.js';

export function renderFaq(container) {
  const el = document.querySelector(container);
  if (!el) return;

  const { sectionLabel, sectionHeading, items } = faqData;

  el.innerHTML = `
    <div class="container faq-layout">
      <div class="faq-intro">
        <p class="section-label">${sectionLabel}</p>
        <h2 class="font-display">${sectionHeading}</h2>
      </div>
      <div class="faq-accordion">
        ${items
          .map(
            (item, i) => `
          <div class="accordion-row">
            <button class="accordion-trigger" aria-expanded="false" aria-controls="faq-panel-${i}">
              <span>${item.question}</span>
              <svg class="chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
            </button>
            <div class="accordion-panel" id="faq-panel-${i}">
              <p class="accordion-panel-inner">${item.answer}</p>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;

  initAccordion('.faq-accordion');
}

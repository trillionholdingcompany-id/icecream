import footerData from '@data/footer.json';

const icons = {
  whatsapp: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.38 1.26 4.8L2 22l5.42-1.42a9.87 9.87 0 0 0 4.62 1.18h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.13-2.9-7C17.16 3.03 14.68 2 12.04 2z"/></svg>`,
  instagram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>`,
  facebook: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
};

export function renderFooter(container) {
  const el = document.querySelector(container);
  if (!el) return;

  el.innerHTML = `
    <div class="footer-wave">
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none"><path d="M0,40 C360,90 1080,-10 1440,40 L1440,80 L0,80 Z" fill="currentColor"/></svg>
    </div>
    <div class="footer-inner container">
      <div class="footer-brand">
        <p class="font-display">${footerData.brand}</p>
        <p class="footer-tagline">${footerData.tagline}</p>
      </div>
      <div class="footer-columns">
        ${footerData.columns
          .map(
            (col) => `
          <div class="footer-column">
            <h4>${col.title}</h4>
            ${col.items ? col.items.map((i) => `<p>${i}</p>`).join('') : ''}
            ${col.links ? col.links.map((l) => `<a href="${l.href}">${l.label}</a>`).join('') : ''}
          </div>
        `
          )
          .join('')}
      </div>
      <div class="footer-social">
        ${footerData.social
          .map(
            (s) => `<a href="${s.href}" aria-label="${s.label}" target="_blank" rel="noopener">${icons[s.icon] || ''}</a>`
          )
          .join('')}
      </div>
    </div>
    <p class="footer-copyright">${footerData.copyright}</p>
  `;
}

import navData from '@data/navigation.json';

/**
 * Renders the floating pill navbar into the given container.
 */
export function renderNavbar(container) {
  const el = document.querySelector(container);
  if (!el) return;

  el.innerHTML = `
    <div class="navbar-inner">
      <a href="#beranda" class="navbar-brand font-display">${navData.brand}</a>
      <nav class="navbar-links" aria-label="Navigasi utama">
        ${navData.links.map((link) => `<a href="${link.href}">${link.label}</a>`).join('')}
      </nav>
      <div class="navbar-actions">
        <button class="icon-btn" aria-label="Akun">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/></svg>
        </button>
        <button class="icon-btn cart-btn" aria-label="Keranjang">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <span class="cart-badge">2</span>
        </button>
      </div>
      <button class="hamburger" aria-label="Buka menu" aria-expanded="false">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
      </button>
    </div>
  `;

  const hamburger = el.querySelector('.hamburger');
  hamburger.addEventListener('click', () => {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!expanded));
    el.classList.toggle('menu-open');
  });
}

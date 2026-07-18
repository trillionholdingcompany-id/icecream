export function renderAbout(container) {
  const el = document.querySelector(container);
  if (!el) return;

  el.innerHTML = `
    <div class="about-wave">
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none"><path d="M0,40 C360,-10 1080,90 1440,40 L1440,0 L0,0 Z" fill="currentColor"/></svg>
    </div>
    <div class="container">
      <h2 class="font-display text-center reveal">
        Kami percaya dapat menangkap kebahagiaan musim panas dalam setiap sekop.
        Dibuat dengan bahan pilihan, disajikan dengan cinta.
      </h2>
    </div>
    <div class="floating-dollop dollop-1 floating"></div>
    <div class="floating-dollop dollop-2 floating"></div>
    <div class="floating-dollop dollop-3 floating"></div>
  `;
}

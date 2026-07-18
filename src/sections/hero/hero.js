import heroData from '@data/hero.json';
import { animation } from '@config/animation.js';

export function renderHero(container) {
  const el = document.querySelector(container);
  if (!el) return;

  const { headline, subtext, ctaPrimary, ctaSecondary, reviewCount, reviewLabel, slides } = heroData;

  el.innerHTML = `
    <div class="hero-bg" style="background:${slides[0].color}"></div>
    <div class="container hero-inner">
      <div class="hero-text">
        <h1 class="font-display">${headline}</h1>
        <p class="hero-subtext">${subtext}</p>
        <div class="hero-cta-row">
          <a href="${ctaPrimary.href}" class="btn btn-primary">${ctaPrimary.label}</a>
          <a href="${ctaSecondary.href}" class="btn btn-ghost">${ctaSecondary.label}</a>
        </div>
        <div class="hero-reviews">
          <div class="avatar-stack">
            <span class="avatar-dot"></span>
            <span class="avatar-dot"></span>
            <span class="avatar-dot"></span>
          </div>
          <div>
            <p class="reviews-count">${reviewCount}</p>
            <p class="reviews-label">${reviewLabel}</p>
          </div>
        </div>
      </div>
      <div class="hero-product" aria-live="polite">
        ${slides
          .map(
            (s, i) => `
          <img
            src="${s.image}"
            alt="${s.flavor}"
            class="hero-tub ${i === 0 ? 'is-active' : ''}"
            data-index="${i}"
          />
        `
          )
          .join('')}
      </div>
    </div>
    <div class="hero-slider-controls">
      <button class="slider-arrow" data-dir="-1" aria-label="Rasa sebelumnya">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <div class="slider-dots">
        ${slides.map((s, i) => `<button class="dot ${i === 0 ? 'is-active' : ''}" data-index="${i}" aria-label="${s.flavor}"></button>`).join('')}
      </div>
      <button class="slider-arrow" data-dir="1" aria-label="Rasa berikutnya">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
      </button>
    </div>
  `;

  initSlider(el, slides);
}

function initSlider(el, slides) {
  let current = 0;
  let autoplayTimer = null;
  const bg = el.querySelector('.hero-bg');
  const tubs = el.querySelectorAll('.hero-tub');
  const dots = el.querySelectorAll('.dot');

  const prefersMotion = window.matchMedia(animation.reducedMotionQuery).matches;

  function goTo(index) {
    const total = slides.length;
    current = (index + total) % total;

    bg.style.transition = prefersMotion
      ? `background-color ${animation.duration.slider}s ${animation.easing.easeInOut}`
      : 'none';
    bg.style.backgroundColor = slides[current].color;

    tubs.forEach((tub, i) => {
      tub.classList.toggle('is-active', i === current);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === current);
    });
  }

  el.querySelectorAll('.slider-arrow').forEach((btn) => {
    btn.addEventListener('click', () => {
      goTo(current + Number(btn.dataset.dir));
      resetAutoplay();
    });
  });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      goTo(Number(dot.dataset.index));
      resetAutoplay();
    });
  });

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    autoplayTimer = setInterval(() => goTo(current + 1), 4000);
  }

  resetAutoplay();
}

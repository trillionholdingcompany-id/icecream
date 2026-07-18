/**
 * Applies scroll-triggered reveal animations to any element with class="reveal".
 * Uses IntersectionObserver — no GSAP dependency required for this basic effect.
 * Elements fade + slide up once when they enter the viewport (see animations.css).
 */
export function initScrollReveal() {
  const prefersReduced = !window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  const elements = document.querySelectorAll('.reveal');

  if (prefersReduced) {
    elements.forEach((el) => (el.style.opacity = 1));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          entry.target.style.animationDelay = `${i * 0.1}s`;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

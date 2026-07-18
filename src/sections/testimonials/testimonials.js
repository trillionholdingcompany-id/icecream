import testimonialsData from '@data/testimonials.json';

export function renderTestimonials(container) {
  const el = document.querySelector(container);
  if (!el) return;

  const { sectionLabel, sectionHeading, items } = testimonialsData;

  el.innerHTML = `
    <div class="container">
      <p class="section-label text-center">${sectionLabel}</p>
      <h2 class="font-display text-center">${sectionHeading}</h2>
      <div class="testimonial-grid">
        ${items
          .map(
            (t) => `
          <div class="card card-testimonial reveal">
            <svg class="quote-icon" width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z"/></svg>
            <p class="quote-text">"${t.quote}"</p>
            <div class="testimonial-author">
              <span class="avatar"></span>
              <div>
                <p class="author-name">${t.name}</p>
                <p class="author-role">${t.role}</p>
              </div>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}

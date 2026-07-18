import '../styles/reset.css';
import '../styles/variables.css';
import '../styles/typography.css';
import '../styles/utilities.css';
import '../styles/animations.css';

import '../components/layout/navbar/navbar.css';
import '../components/layout/footer/footer.css';
import '../components/ui/accordion/accordion.css';
import '../components/ui/card/card.css';
import '../components/ui/button/button.css';

import '../sections/hero/hero.css';
import '../sections/about/about.css';
import '../sections/feature-grid/feature-grid.css';
import '../sections/faq/faq.css';
import '../sections/testimonials/testimonials.css';

import { renderNavbar } from '../components/layout/navbar/navbar.js';
import { renderFooter } from '../components/layout/footer/footer.js';
import { renderHero } from '../sections/hero/hero.js';
import { renderAbout } from '../sections/about/about.js';
import { renderFeatureGrid } from '../sections/feature-grid/feature-grid.js';
import { renderFaq } from '../sections/faq/faq.js';
import { renderTestimonials } from '../sections/testimonials/testimonials.js';
import { initScrollReveal } from '../animations/reveal.js';

document.addEventListener('DOMContentLoaded', () => {
  renderNavbar('#navbar');
  renderHero('#hero');
  renderAbout('#about');
  renderFeatureGrid('#produk');
  renderFaq('#faq');
  renderTestimonials('#testimonials');
  renderFooter('#footer');

  initScrollReveal();
});

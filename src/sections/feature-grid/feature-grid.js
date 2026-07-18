import featuresData from '@data/features.json';

function formatRupiah(amount) {
  return 'Rp ' + amount.toLocaleString('id-ID');
}

export function renderFeatureGrid(container) {
  const el = document.querySelector(container);
  if (!el) return;

  const { sectionLabel, sectionHeading, products } = featuresData;

  el.innerHTML = `
    <div class="container">
      <p class="section-label text-center">${sectionLabel}</p>
      <h2 class="font-display text-center">${sectionHeading}</h2>
      <div class="product-grid">
        ${products
          .map(
            (p) => `
          <div class="card card-product reveal">
            <img src="${p.image}" alt="${p.flavor}" loading="lazy" />
            <h3>${p.flavor}</h3>
            <p class="price">${formatRupiah(p.price)}</p>
            <a href="#kontak" class="btn btn-primary">BELI SEKARANG</a>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}

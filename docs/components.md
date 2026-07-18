# Daftar Komponen

## Layout Components (`src/components/layout/`)

| Komponen | Fungsi | File |
|---|---|---|
| Navbar | Navbar pill mengambang, sticky, hamburger di mobile | `navbar/navbar.js`, `navbar/navbar.css` |
| Footer | Footer dengan wave divider, kolom info, social links | `footer/footer.js`, `footer/footer.css` |

## UI Components (`src/components/ui/`)

| Komponen | Fungsi | File |
|---|---|---|
| Button | Style tombol (primary/ghost), lihat `.btn` di utilities.css | `button/button.css` |
| Accordion | Logic expand/collapse untuk FAQ | `accordion/accordion.js`, `accordion/accordion.css` |
| Card | Style kartu produk & testimoni | `card/card.css` |

Folder `input/`, `badge/`, `modal/`, `tooltip/`, `tabs/`, `loader/` sudah disiapkan strukturnya untuk pengembangan lanjutan, tapi belum dipakai di template versi ini — silakan isi sesuai kebutuhan jika kamu menambah fitur baru (misalnya form kontak akan butuh komponen `input/`).

## Sections (`src/sections/`)

| Section | Fungsi | Data Source |
|---|---|---|
| Hero | Headline, slider produk 5 rasa, CTA | `data/hero.json` |
| About | Brand mission statement, floating dollops | (teks hardcoded di `about.js`, bisa dipindah ke JSON jika perlu) |
| Feature Grid | Katalog produk 4 kolom | `data/features.json` |
| FAQ | Accordion pertanyaan umum | `data/faq.json` |
| Testimonials | Grid 3 kartu testimoni | `data/testimonials.json` |

Section lain (`pricing/`, `timeline/`, `gallery/`, dll) sudah disiapkan foldernya mengikuti struktur project, namun belum diisi — template ini berfokus pada landing page single-page untuk brand es krim. Silakan isi section tambahan mengikuti pola yang sama seperti section yang sudah ada jika kamu ingin memperluas halaman.

## Pola Umum Setiap Section

Setiap section mengikuti pola yang sama:

```js
import sectionData from '@data/nama.json';

export function renderNamaSection(container) {
  const el = document.querySelector(container);
  if (!el) return;
  el.innerHTML = `...template string pakai data dari JSON...`;
}
```

Lalu diimport dan dipanggil di `src/app/app.js`.

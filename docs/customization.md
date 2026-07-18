# Panduan Kustomisasi

## Mengganti Nama Brand

Nama "website kamu" muncul di beberapa tempat. Cara paling cepat mengganti semuanya:

1. `src/config/site.js` — field `name`
2. `src/data/navigation.json` — field `brand`
3. `src/data/footer.json` — field `brand`
4. `src/app/index.html` — tag `<title>`

## Mengganti Rasa/Varian Produk

Setiap varian (slide di hero + kartu di katalog) didefinisikan di dua tempat:

- `src/data/hero.json` → array `slides` (untuk hero slider)
- `src/data/features.json` → array `products` (untuk grid katalog)

Setiap item butuh: `id`, `flavor` (nama rasa), `color` (hex warna latar saat slide aktif — khusus hero), `price` (khusus katalog), dan `image` (URL gambar transparan).

Untuk menambah varian ke-6: cukup tambahkan object baru ke array, sistem otomatis menyesuaikan (dots slider, grid kolom, dst).

## Mengganti Warna Section

Setiap section punya warna latar yang didefinisikan lewat CSS variable di `src/styles/colors.css`, lalu dipakai di file CSS section masing-masing:

- `src/sections/about/about.css` → `background: var(--color-active-peach)`
- `src/sections/feature-grid/feature-grid.css` → `background: var(--color-section-brown)`
- `src/sections/faq/faq.css` → `background: var(--color-active-green)`
- `src/sections/testimonials/testimonials.css` → `background: var(--color-section-yellow)`

Ganti value hex di `colors.css`, otomatis berlaku ke semua tempat yang memakai variable tersebut.

## Mengganti Font

Font diatur di dua tempat yang harus konsisten:

1. Import Google Fonts di `src/app/index.html` (tag `<link>`)
2. Nama font di `src/styles/typography.css` (`--font-display`, `--font-body`)

## Menambah Section Baru

1. Buat folder baru di `src/sections/nama-section/`
2. Buat `nama-section.js` (logic render) dan `nama-section.css` (styling)
3. Import dan panggil dari `src/app/app.js`
4. Tambahkan `<section id="nama-section">` di `src/app/index.html`

Lihat section yang sudah ada (misal `src/sections/testimonials/`) sebagai contoh pola yang dipakai.

# Panduan Animasi

## Ringkasan Sistem Animasi

Template ini memakai dua jenis animasi:

1. **Scroll reveal** (`src/animations/reveal.js`) — elemen dengan class `.reveal` akan fade + slide up saat muncul di viewport. Dipakai di kartu produk dan testimoni.
2. **CSS transition manual** — dipakai untuk interaksi seperti hover tombol, slider hero, dan accordion FAQ. Didefinisikan langsung di file CSS masing-masing komponen.

## Hero Slider (Animasi Paling Kompleks)

Logic ada di `src/sections/hero/hero.js`, fungsi `initSlider()`. Cara kerjanya:

- Setiap slide (`slides` array di `hero.json`) punya `color` (warna latar) dan `image` (gambar produk).
- Saat slide berganti, dua hal terjadi bersamaan lewat CSS transition: warna latar (`.hero-bg`) berubah, dan gambar tub lama fade-out sambil gambar baru fade-in + scale-up.
- Auto-play berjalan tiap 4 detik lewat `setInterval`, di-reset setiap kali user klik panah/dot manual.

Untuk mengubah kecepatan transisi, edit `--slider-duration` di `src/config/animation.js` (`duration.slider`), lalu sesuaikan juga di `src/sections/hero/hero.css` pada `.hero-tub` (`transition: ... 0.8s ...`).

## Floating Dollops (Brand Mission Section)

Animasi float sederhana pakai CSS `@keyframes` di `src/styles/animations.css` (class `.floating`). Setiap dollop punya `animation-delay` berbeda (lihat `src/sections/about/about.css`) supaya geraknya tidak serempak/robotic.

## Menambah Animasi Baru

1. Tambahkan `@keyframes` baru di `src/styles/animations.css`.
2. Buat class utility baru (misal `.my-animation`).
3. Tambahkan class tersebut ke elemen HTML yang relevan lewat template string di file `.js` section terkait.

## Accessibility — Reduced Motion

Semua animasi otomatis nonaktif untuk user yang mengaktifkan "reduce motion" di sistem operasi mereka. Ini diatur di:

- `src/styles/reset.css` — mematikan CSS animation/transition secara global lewat media query
- `src/animations/reveal.js` — cek `prefers-reduced-motion` sebelum menjalankan IntersectionObserver

Jangan hapus pengecekan ini saat menambah animasi baru — selalu bungkus animasi baru dengan pengecekan yang sama.

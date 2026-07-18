# website kamu — Ice Cream Landing Page Template

Template landing page premium untuk brand es krim, siap deploy dan siap edit. Dibuat dengan HTML/CSS/JavaScript murni (Vite sebagai dev server ringan) — tidak ada framework berat, mudah dipahami dan dikustomisasi.

## Cara Menjalankan (Development)

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser. Setiap perubahan file akan otomatis ter-refresh.

## Cara Build untuk Production

```bash
npm run build
```

Hasil build ada di folder `dist/` — folder ini yang di-deploy ke hosting kamu.

## Cara Deploy ke GitHub Pages

1. Push project ini ke repository GitHub kamu.
2. Jalankan `npm run build`.
3. Deploy isi folder `dist/` ke branch `gh-pages` (bisa pakai package `gh-pages` atau GitHub Actions).
4. Aktifkan GitHub Pages di Settings repo, arahkan ke branch `gh-pages`.

Atau, lebih simpel: hubungkan repo ini ke **Vercel** atau **Netlify** — keduanya otomatis mendeteksi Vite dan langsung bisa deploy tanpa konfigurasi tambahan.

## Struktur Project

```
website/
├── public/              → Aset statis (favicon, robots.txt, dll)
├── src/
│   ├── app/              → HTML utama & entry point JS
│   ├── assets/            → Gambar, video, font
│   ├── components/        → Komponen UI & layout yang bisa dipakai ulang
│   ├── sections/           → Setiap bagian halaman (hero, about, dll)
│   ├── animations/          → Logic animasi (scroll reveal, dll)
│   ├── data/                → ISI KONTEN kamu (edit di sini!)
│   ├── styles/               → Design tokens & CSS global
│   └── config/                 → Pengaturan brand & tema
├── docs/                        → Panduan lebih detail
└── examples/                      → Variasi niche lain (referensi)
```

## Cara Edit Konten (Paling Sering Dipakai)

**Kamu TIDAK perlu sentuh kode JavaScript untuk ganti teks, harga, atau gambar.** Semua konten ada di folder `src/data/` sebagai file `.json`:

| Mau ganti apa? | Edit file ini |
|---|---|
| Headline, subteks, tombol hero | `src/data/hero.json` |
| Gambar & warna slider produk | `src/data/hero.json` → `slides` |
| Menu link navbar | `src/data/navigation.json` |
| Produk & harga di katalog | `src/data/features.json` |
| Pertanyaan FAQ | `src/data/faq.json` |
| Testimoni pelanggan | `src/data/testimonials.json` |
| Alamat, jam buka, social media | `src/data/footer.json` |
| Judul tab browser & SEO | `src/data/seo.json` |

Contoh: mau ganti harga es krim? Buka `src/data/features.json`, cari `"price": 125000`, ganti angkanya, save. Selesai — tidak perlu build ulang saat development (`npm run dev` auto-refresh).

## Cara Ganti Warna & Font

Buka `src/config/theme.js` — semua warna brand ada di sana dalam satu tempat. Ganti hex code-nya, otomatis berlaku ke seluruh halaman karena semua komponen memakai CSS variable dari file ini (lihat `src/styles/colors.css`).

## Cara Ganti Gambar Produk

Gambar produk saat ini memakai URL dari Cloudinary (lihat `src/data/hero.json` dan `src/data/features.json`). Kamu bisa:
1. Ganti URL-nya langsung ke link gambar kamu sendiri (Cloudinary, atau hosting gambar lain).
2. Atau taruh file gambar kamu di `src/assets/images/products/` dan ubah path di file JSON menjadi path lokal.

## Butuh Bantuan Lebih Detail?

Lihat folder `docs/`:
- `docs/customization.md` — panduan kustomisasi lebih dalam
- `docs/deployment.md` — panduan deploy ke berbagai platform
- `docs/animations.md` — cara kerja animasi di template ini
- `docs/components.md` — daftar komponen yang tersedia

## Lisensi

Lihat `LICENSE`. Template ini bebas digunakan dan dimodifikasi untuk proyek kamu.

---

Prompt asli dari input.academy — terima kasih telah membuat dan menggunakan template ini.

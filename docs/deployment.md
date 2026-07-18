# Panduan Deployment

## Opsi 1: Vercel (Paling Direkomendasikan)

1. Push project ke GitHub repository.
2. Buka [vercel.com](https://vercel.com), login dengan akun GitHub.
3. Klik "New Project", pilih repository ini.
4. Vercel otomatis mendeteksi Vite — biarkan setting default.
5. Klik "Deploy". Selesai dalam ~1 menit.

Setiap kali kamu push perubahan ke branch utama, Vercel otomatis deploy ulang.

## Opsi 2: Netlify

1. Push project ke GitHub repository.
2. Buka [netlify.com](https://netlify.com), login dengan akun GitHub.
3. Klik "Add new site" → "Import an existing project".
4. Pilih repository ini.
5. Build command: `npm run build`, Publish directory: `dist`.
6. Klik "Deploy site".

## Opsi 3: GitHub Pages

GitHub Pages butuh sedikit setup tambahan karena Vite build ke folder `dist/`, bukan root repo.

1. Install package deploy helper:
   ```bash
   npm install --save-dev gh-pages
   ```
2. Tambahkan script berikut ke `package.json` di bagian `"scripts"`:
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```
3. Jalankan:
   ```bash
   npm run deploy
   ```
4. Di Settings repo GitHub → Pages, pilih branch `gh-pages` sebagai source.

## Opsi 4: Hosting Statis Lain (Hostinger, Niagahoster, dll)

1. Jalankan `npm run build` di komputer kamu.
2. Upload seluruh isi folder `dist/` ke `public_html` (atau folder root hosting kamu) lewat FTP/File Manager.
3. Pastikan `index.html` ada di root folder yang di-upload.

## Custom Domain

Setelah deploy ke Vercel/Netlify, tambahkan custom domain kamu lewat dashboard masing-masing platform (Settings → Domains). Kedua platform menyediakan panduan step-by-step di dashboard mereka.

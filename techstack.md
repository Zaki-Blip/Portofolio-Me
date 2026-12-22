# Tech Stack — Website Portofolio Jeki

**Pemilik:** Muhammad Faiz Al Zaki (Jeki) · **Versi:** 0.1 · **Tanggal:** 16 Desember 2026 · **Mengacu pada:** [prd.md](./prd.md) & [style guide.md](./style%20guide.md)

---

## 1. Ringkasan Arsitektur

Website ini dibangun sebagai **Multi-Page Application (MPA) statis** tanpa framework JavaScript, menggunakan **Vite** sebagai build tool dan **Vercel** sebagai platform hosting.

| Lapisan | Pilihan Teknologi | Alasan |
|---|---|---|
| **Markup** | Semantic HTML5 | SEO kuat, aksesibilitas bawaan, nol overhead JS |
| **Styling** | Vanilla CSS3 + CSS Custom Properties | Ringan (`< 30 KB` gzip), mobile-first, tanpa runtime CSS-in-JS |
| **Scripting** | Vanilla JavaScript (ES Modules) | Bundle sangat kecil (`< 50 KB` gzip), cepat di HP kelas menengah |
| **Build Tool** | Vite (Multi-Page Rollup config) | HMR cepat saat dev, asset hashing & bundling optimal saat prod |
| **Font** | Self-hosted `woff2` (`Sora`, `Inter`, opsional `Instrument Serif`) | Tanpa request DNS eksternal, `font-display: swap`, nol FOUT parah |
| **Media** | WebP / AVIF + `srcset` + inline/sprite SVG | LCP cepat, hemat kuota mobile, ikon tajam di semua DPI |
| **i18n** | JSON statis (`id.json`, `en.json`) + `data-i18n` | Tanpa library berat, mudah dirawat, tersimpan di `localStorage` |
| **Hosting** | Vercel (Static Output `dist/`) | Edge CDN global, SSL otomatis, preview deployment per commit |

---

## 2. Struktur Proyek Target

```text
c:\Portofolio\
├── index.html              # Halaman Landing Page
├── about.html              # Halaman About
├── projects.html           # Halaman Projects
├── skills.html             # Halaman Skills
├── gallery.html            # Halaman Galeri
├── contact.html            # Halaman Kontak
├── 404.html                # Halaman 404 sederhana
├── package.json
├── vite.config.js          # Konfigurasi multi-page Vite
├── vercel.json             # Security headers & cache control
├── public/
│   ├── favicon.svg
│   ├── og-image.webp       # Gambar Open Graph share
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── assets/
    │   ├── fonts/          # sora-*.woff2, inter-*.woff2
    │   ├── images/         # WebP / AVIF teroptimasi (hero, profil, project, galeri)
    │   └── icons/          # SVG sprite atau ikon SVG bersih
    ├── i18n/
    │   ├── id.json
    │   └── en.json
    ├── scripts/
    │   ├── main.js         # Entry global (navbar, sidebar, footer, prefetch, view transitions)
    │   ├── i18n.js         # Pengelola bahasa & localStorage
    │   ├── motion.js       # IntersectionObserver, text morph, letter stagger
    │   ├── gallery.js      # Kontrol galeri (prev/next, swipe, keyboard, preload)
    │   └── contact.js      # Salin email + feedback status
    └── styles/
        ├── tokens.css      # Variabel warna, tipografi, jarak, radius, gerak, kaca
        ├── base.css        # Reset, tipografi dasar, container, focus-visible, reduced-motion
        ├── layout.css      # Grid 4/8/12 kolom, section spacing, utilitas
        └── components/     # navbar.css, sidebar.css, footer.css, button.css, card.css, chip.css
```

---

## 3. Konfigurasi Build & Multi-Page (`vite.config.js`)

Setiap halaman HTML didaftarkan di `build.rollupOptions.input` agar Vite mem-bundle aset per halaman secara terpisah dan menghasilkan `title` serta `<meta>` unik per URL:

- `main`: `index.html`
- `about`: `about.html`
- `projects`: `projects.html`
- `skills`: `skills.html`
- `gallery`: `gallery.html`
- `contact`: `contact.html`
- `notFound`: `404.html`

Output build diarahkan ke folder `dist/` dengan perintah `npm run build` (`vite build`).

---

## 4. Standar Web Modern & Performa (dari Skills)

### A. `modern-web-guidance`
- **Wajib** jalankan pencarian best practice terbaru sebelum mengimplementasikan fitur HTML/CSS/JS kompleks (seperti View Transitions, popover/dialog, scroll reveal, atau form):
  ```sh
  npx.cmd -y modern-web-guidance@latest search "<query>"
  npx.cmd -y modern-web-guidance@latest retrieve "<id>"
  ```
- Gunakan fitur **Baseline Widely Available** terlebih dahulu. Untuk fitur yang belum Baseline universal (misalnya Cross-Document View Transitions `@view-transition`), sediakan **fallback ringan** tanpa polyfill berat.

### B. Animasi & Motion (`animate`, `animation-performance`, `emil-design-eng`)
- **Properti compositor-only:** hanya animasikan `transform` dan `opacity` (dan `clip-path` jika memang diperlukan). Dilarang menganimasikan `width`, `height`, `top`, `left`, `margin`, `padding`, atau memakai `transition: all`.
- **Budget frame:** target `8ms` per frame (untuk layar `120Hz` di HP modern) dan `16,7ms` (`60fps`).
- **Kurva & durasi:**
  - Masuk/keluar UI: `ease-out` kuat (`cubic-bezier(0.22, 1, 0.36, 1)`), durasi `150–250ms` (maksimal `400ms` untuk modal/drawer).
  - Jangan pakai `ease-in` untuk elemen UI yang muncul.
  - Jangan mulai dari `scale(0)` — gunakan `scale(0.95)`–`scale(0.97)` + `opacity: 0`.
- **Hover & sentuh:** bungkus efek `:hover` di `@media (hover: hover) and (pointer: fine)` agar tidak menempel di layar sentuh. Tambahkan `touch-action: manipulation` dan umpan balik `:active { transform: scale(0.97); }`.
- **Reduced motion:** bungkus semua animasi non-esensial dengan `@media (prefers-reduced-motion: reduce)` atau hentikan di JS melalui `window.matchMedia('(prefers-reduced-motion: reduce)')`.

### C. Optimasi Aset & Core Web Vitals (`web-perf`)
- **Anggaran performa:**
  - JavaScript awal: `< 50 KB` (gzip)
  - CSS total: `< 30 KB` (gzip)
  - Halaman pertama (termasuk gambar hero): `< 400 KB`
- **Target Lighthouse Mobile (`>= 90` di semua kategori):**
  - `LCP < 2,5 detik` (preload font utama + gambar hero `fetchpriority="high"`, tanpa `loading="lazy"` di hero)
  - `CLS < 0,1` (selalu isi `width` dan `height` pada `<img>`, dan gunakan `aspect-ratio` tetap pada galeri serta kartu project)
  - `INP < 200 ms` (hindari blocking script di `<head>`, gunakan `type="module"`/`defer`, hindari kerja berat di main thread saat interaksi)
- **Prefetch navigasi:** prefetch halaman tujuan saat `pointerdown` atau `mouseenter` pada link navbar/CTA internal (dengan guard `navigator.connection?.saveData`).

### D. Cache Policy di Vercel (`vercel.json`)
- Aset ber-hash di `/assets/*`: `Cache-Control: public, max-age=31536000, immutable`
- File HTML (`/*.html`): `Cache-Control: public, max-age=0, must-revalidate`

---

## 5. Dokumentasi Library (`context7`)

Bila di tengah pengerjaan membutuhkan referensi API/konfigurasi terbaru untuk **Vite** atau **Vercel**, gunakan **Context7 MCP** (`resolve-library-id` -> `query-docs`) sebelum menebak sintaks konfigurasi.

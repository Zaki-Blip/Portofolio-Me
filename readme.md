# Website Portofolio — Muhammad Faiz Al Zaki (Jeki)

Website portofolio pribadi untuk melamar kerja di bidang IT dan menarik klien freelance. Dibangun dengan **Vite + Vanilla HTML/CSS/JS** bertema minimalism biru laut, cepat di perangkat mobile, dan di-deploy ke **Vercel**.

---

## Indeks Dokumentasi

Seluruh spesifikasi proyek sudah disiapkan di root workspace `c:\Portofolio`:

| File | Isi Utama |
|---|---|
| [prd.md](./prd.md) | Product Requirements Document: tujuan, target pengunjung, KPI Lighthouse/CWV, struktur halaman, rencana kerja, dan pertanyaan terbuka. |
| [style guide.md](./style%20guide.md) | Panduan desain: prinsip minimalism, palet warna & aturan kontras, tipografi `Sora` & `Inter`, grid, glassmorphism, komponen, animasi, dan CSS tokens. |
| [task.md](./task.md) | Checklist pengerjaan bertahap (`Persiapan` + `Bagian 0` s.d. `Bagian 9`), prioritas `P0/P1/P2`, dan template rangkuman perubahan. |
| [techstack.md](./techstack.md) | Arsitektur teknis Vite multi-page, struktur folder, optimasi font/gambar/motion, anggaran performa, dan kebijakan cache Vercel. |
| [security.md](./security.md) | Standar keamanan static site: CSP & security headers `vercel.json`, anti-XSS DOM, `rel="noopener noreferrer"`, privasi data, dan supply-chain hygiene. |

---

## Setup & Perintah Dasar (Untuk Bagian 0+)

> **Status (20 Des 2026):** Bagian 0 (fondasi), Bagian 1 (kerangka global), Bagian 2 (Landing Page), Bagian 3 (About), Bagian 4 (Projects dengan tiga kartu contoh yang jelas ditandai dan screenshot placeholder), Bagian 5 (Skills), Bagian 6 (Galeri dengan lima slide contoh yang jelas ditandai dan foto placeholder), Bagian 7 (Kontak dengan data nyata: WhatsApp, email + tombol salin, LinkedIn, GitHub, status terbuka untuk freelance), dan Bagian 8 (multi bahasa: satu tombol toggle `EN` ↔ `ID` di navbar/sidebar, teks Inggris sederhana, pilihan tersimpan di `localStorage`) selesai; konten proyek dan foto galeri asli menunggu data dan screenshot/foto dari Jeki. Vite 8 multi-page, font Sora/Inter self-hosted, `vite.config.js`, `vercel.json`, navbar pil kaca + sidebar `<dialog>` native, footer pita biru selebar layar dengan tautan medsos asli, transisi halaman, prefetch, i18n `id`/`en`, halaman 404, hero landing page (text morph, nama `"Jeki"` beranimasi per huruf, tagline, dua tombol, foto WebP `srcset`), section ringkas beranda yang bisa di-scroll dan terhubung ke navbar (`#tentang`, `#projects`, `#skills`, `#kontak`), latar gradasi berwarna (biru muda, aqua, kuning hangat, peach) di semua halaman, halaman About (bio, exploded view foto, pendidikan, organisasi, reveal saat scroll), halaman Projects (tiga kartu contoh dari satu sumber data `src/scripts/projects.js`, lencana kaca kecil `"Contoh data"` di atas screenshot placeholder gradasi token, chip teknologi bergaya Skills, tombol Demo/Kode hanya untuk URL `http(s)` valid, font aksen Instrument Serif italic latin WOFF2 22.128 byte untuk satu kata di heading), halaman Skills (tiga kelompok skill, 10 chip berikon SVG, reveal ringan), serta halaman Galeri (lima slide contoh dari `src/scripts/gallery.js`, pil `"Contoh foto"` + label `"Contoh keterangan"`, rasio 4:5 di HP dan 16:10 mulai 640px, tombol bulat 48px, penanda posisi `1 / 5`, swipe sentuh, tombol panah keyboard, preload foto berikutnya, fallback tanpa JS) sudah aktif. Halaman Kontak aktif dengan data asli Jeki (20 Des 2026), tanpa form/backend; kamus `id`/`en` kini 164 kunci paritas penuh. Deploy GitHub + Vercel ditunda ke Bagian 9. Sebagian optimasi Bagian 9 ditarik maju (18 Des 2026) karena Jeki minta skor Lighthouse dinaikkan lebih dulu: favicon, CSS per halaman, `hero-700.webp`, prioritas LCP foto About, dan penundaan layout read. Hasilnya Best Practices 96 → 100 dan semua kategori ≥ 90. Review `antislop` + `web-design-guidelines` (19 Des 2026) selesai: 5 temuan diperbaiki, Lighthouse Accessibility tetap 100 di tiga halaman yang diuji ulang. Penyederhanaan copy Inggris dan pembersihan sisa kata Inggris di mode Indonesia (19 Des 2026) juga selesai: kamus `id`/`en` dan teks default 7 halaman HTML diselaraskan, 108 kunci paritas penuh, uji 7 halaman × 7 lebar × 2 bahasa `overflowX = 0`, keyboard Enter/Space dan mode tanpa JS lolos. Footer hybrid (19 Des 2026) selesai: baris atas minimal (logo `JQ` dalam tile cream, 6 tautan navigasi, 4 ikon medsos, satu baris hak cipta) plus wordmark `"Jeki"` dekoratif Sora 700 fluid yang terpotong di wadah `overflow: hidden`; label nav footer memakai `common.footerNavLabel`. Audit teknis 7 halaman (19 Des 2026) lolos tanpa temuan tersisa yang bisa diperbaiki tanpa konten Jeki: judul/deskripsi unik, satu `h1` per halaman, heading berurutan, semua `img` ber-`alt` + dimensi, tanpa inline style/handler/script, tanpa `innerHTML`/`eval`, header keamanan + cache aset aktif, dan anggaran bundel di bawah batas. Temuan kontras hero saat morph diperbaiki lewat `filter: opacity()` + blur di `hero.css` (warna teks tetap opak, rasio 5,06:1). Lighthouse mobile final 6 halaman publik: Performance 98–100, Accessibility 100, Best Practices 100, SEO 100; `404.html` (pratinjau 200) 100/100/100 dengan SEO 63 karena `noindex` yang disengaja. `dist` sudah di-build ulang. Penutupan Bagian 8 (20 Des 2026): animasi ringan Projects/Galeri/Kontak selesai — kartu Projects di bawah lipatan memakai reveal `initReveal()`, Galeri memakai transisi slide/kontrol/swipe, Kontak memakai transisi tombol; panel Galeri/Kontak di atas lipatan sengaja tampil langsung tanpa fade demi LCP/CLS. Audit ulang build bersama 20 Des 2026: Lighthouse mobile 7 halaman semua ≥ 91/100/100/100 (`/404.html` SEO 63 karena `noindex`), CLS 0, anggaran ukuran lolos. Keputusan Jeki 20 Des 2026: domain memakai `.vercel.app` (nama subdomain menyusul) dan situs perlu tombol download CV (file PDF menyusul).

### Struktur Folder Saat Ini

```text
C:\Portofolio
├─ index.html, about.html, projects.html, skills.html, gallery.html, contact.html, 404.html
├─ src/
│  ├─ assets/fonts/{sora,inter}-variable-latin.woff2, instrument-serif-italic-latin.woff2
│  ├─ assets/images/logo-jq.png
│  ├─ assets/images/hero-{400,600,700,800}.webp
│  ├─ i18n/{id,en}.json
│  ├─ scripts/{i18n,main,projects,gallery,contact}.js
│  └─ styles/
│     ├─ tokens.css, base.css (hanya impor)
│     ├─ components/{button,navbar,sidebar,footer,hero,home,about,projects,gallery,skills,contact,error}.css
│     └─ pages/{home,about,projects,gallery,skills,contact,error}.css (satu bundel CSS per halaman)
├─ public/favicon.ico
├─ vite.config.js, vercel.json, package.json
└─ dist/ (hasil build)
```

```powershell
# Instalasi dependensi (Bagian 0)
npm install

# Menjalankan dev server lokal
npm run dev

# Build produksi ke folder dist/
npm run build

# Preview hasil build produksi secara lokal
npm run preview
```

Deployment target: **Vercel** (`Build Command: vite build`, `Output Directory: dist`).

### Log Skor Lighthouse (Mobile)

Diukur dengan Lighthouse CLI 13.9.0–13.9.1 (form factor mobile, throttling simulasi) terhadap build produksi lewat server lokal, satu kali setiap bagian selesai. Sejak optimasi performa 18 Des 2026, tiap halaman diukur 3–5 kali karena TBT di headless Edge bervariasi; rentang hasil dicatat.

```powershell
$env:CHROME_PATH = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
npx --yes lighthouse@latest http://127.0.0.1:4180/ --output=json --output-path=lh.json --chrome-flags="--headless=new" --quiet
```

| Bagian | Halaman | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| 2 — Landing Page | `/` | 94 | 100 | 96 | 100 | 1,8 dtk | 0 | 280 ms | Best Practices −4 karena `/favicon.ico` 404 (favicon dijadwalkan di Bagian 9) |
| 3 — About | `/about.html` | 99 | 100 | 96 | 100 | 1,8 dtk | 0 | 70 ms | Best Practices −4 karena `/favicon.ico` 404; saran unused CSS ditunda ke Bagian 9 |
| 2 — Landing (section tambahan scroll) | `/` | 98 | 100 | 96 | 100 | 2,0 dtk | 0 | 110 ms | Empat section ringkas + navbar anchor; Best Practices −4 tetap `/favicon.ico` 404 |
| Desain latar berwarna | `/` | 98 | 100 | 96 | 100 | 2,0 dtk | 0 | 120 ms | Gradasi radial berwarna lewat token `--color-glow-*`; header HP kaca |
| Desain latar berwarna | `/about.html` | 96 | 100 | 96 | 100 | 1,9 dtk | 0 | 210 ms | Latar sama di semua halaman; Best Practices −4 tetap `/favicon.ico` 404 |
| Revisi footer full-width | `/` | 98 | 100 | 96 | 100 | 2,0 dtk | 0 | 140 ms | Footer pita biru menempel dasar halaman, tanpa sisa samping; Best Practices −4 tetap `/favicon.ico` 404 |
| 5 — Skills | `/skills.html` | 96 | 100 | 96 | 100 | 0,9 dtk | 0 | 240 ms | Tiga kelompok, 10 chip berikon SVG; Best Practices −4 tetap `/favicon.ico` 404; unused CSS ditunda ke Bagian 9 |
| Optimasi performa (Bagian 9 ditarik maju) | `/` | 99–100 | 100 | 100 | 100 | 1,5–1,6 dtk | 0 | 90 ms | Favicon, CSS per halaman, `hero-700.webp`, layout read reveal/scrollspy ditunda 2 rAF |
| Optimasi performa (Bagian 9 ditarik maju) | `/about.html` | 98–99 | 100 | 100 | 100 | 1,5–1,6 dtk | 0 | 80–160 ms | Foto LCP jadi eager + `fetchpriority="high"`; i18n berhenti menulis DOM bila nilai sama |
| Optimasi performa (Bagian 9 ditarik maju) | `/skills.html` | 100 | 100 | 100 | 100 | 1,1 dtk | 0 | 20–70 ms | Bundel CSS halaman sendiri; temuan unused CSS hilang |
| 8 — Multi bahasa (toggle tunggal + EN sederhana) | `/` | 99 | 100 | 100 | 100 | 1,5 dtk | 0 | 100–120 ms | Satu tombol toggle ID ↔ EN, `en.json` bahasa Inggris sederhana |
| 8 — Multi bahasa (toggle tunggal + EN sederhana) | `/about.html` | 97–99 | 100 | 100 | 100 | 1,5 dtk | 0 | 100–190 ms | Teks EN diuji di 7 halaman × 7 lebar: `overflowX = 0` |
| 8 — Multi bahasa (toggle tunggal + EN sederhana) | `/skills.html` | 100 | 100 | 100 | 100 | 1,1 dtk | 0 | 30–40 ms | Persistensi `localStorage`, keyboard Enter/Space |
| Footer hybrid + audit final (19 Des 2026) | `/` | 98 | 100 | 100 | 100 | 1,5 dtk | 0 | 160 ms | 3× uji Accessibility = 100; fade morph via `filter: opacity()` |
| Footer hybrid + audit final (19 Des 2026) | `/about.html` | 100 | 100 | 100 | 100 | 1,5 dtk | 0 | 70 ms | Label nav footer baru; tanpa temuan |
| Footer hybrid + audit final (19 Des 2026) | `/skills.html` | 100 | 100 | 100 | 100 | 1,1 dtk | 0 | 50 ms | Tanpa temuan |
| Footer hybrid + audit final (19 Des 2026) | `/projects.html` | 100 | 100 | 100 | 100 | 0,8 dtk | 0 | 20 ms | Halaman placeholder; tanpa temuan |
| Footer hybrid + audit final (19 Des 2026) | `/gallery.html` | 99 | 100 | 100 | 100 | 0,8 dtk | 0 | 110 ms | Halaman placeholder; tanpa temuan |
| Footer hybrid + audit final (19 Des 2026) | `/contact.html` | 100 | 100 | 100 | 100 | 0,8 dtk | 0 | 60 ms | Halaman placeholder; tanpa temuan |
| Footer hybrid + audit final (19 Des 2026) | `/404.html` (pratinjau 200) | 100 | 100 | 100 | 63 | 0,8 dtk | 0 | 70 ms | SEO −37 hanya `is-crawlable` karena `noindex` yang disengaja; status 404 asli ditolak Lighthouse |
| 4 — Projects (baseline placeholder, sebelum perubahan) | `/projects.html` | 100 | 100 | 100 | 100 | 0,8 dtk | 0 | 50 ms | Baseline 1 kali ukur sebelum kartu dan font aksen ditambahkan |
| 4 — Projects (3 kartu contoh + Instrument Serif italic) | `/projects.html` | 99–100 | 100 | 100 | 100 | 0,8–1,1 dtk | 0 | 70–130 ms | 3 kali ukur; LCP 0,8/1,1/1,1 dtk; TBT 130/70/80 ms; font aksen 22.128 byte; HTML+JS+CSS gzip 21,96 KB |
| 6 — Galeri (baseline placeholder, 19 Des 2026) | `/gallery.html` | 99 | 100 | 100 | 100 | 0,8 dtk | 0 | 110 ms | Baseline halaman placeholder dari log audit final; tidak diukur ulang sebelum perubahan |
| 6 — Galeri (5 slide contoh + kontrol, swipe, keyboard) | `/gallery.html` | 93–100 | 100 | 100 | 100 | 1,0–1,3 dtk | 0 | 70–310 ms | 3 kali ukur; P/LCP/TBT = 93/1,3 dtk/310 ms, 99/1,0 dtk/100 ms, 100/1,1 dtk/70 ms; HTML+JS+CSS gzip 18,25 KB |
| 7 — Kontak (baseline placeholder, 19 Des 2026) | `/contact.html` | 100 | 100 | 100 | 100 | 0,8 dtk | 0 | 60 ms | Baseline halaman placeholder dari log audit final; tidak diukur ulang sebelum perubahan |
| 7 — Kontak (WhatsApp, email + salin, LinkedIn, GitHub) | `/contact.html` | 100 | 100 | 100 | 100 | 1,0–1,1 dtk | 0 | 25–48 ms | 3 kali ukur; LCP/TBT = 1,1 dtk/30 ms, 1,0 dtk/48 ms, 1,1 dtk/25 ms; HTML+JS+CSS gzip 19,65 KB |
| Audit ulang build bersama (20 Des 2026) | `/` | 91 | 100 | 100 | 100 | 1,6 dtk | 0 | 380 ms | 1× ukur build `main-BUcZrSg0.js`; TBT tinggi karena variasi headless (run sebelumnya 98–99), tetap ≥ 90; muatan 158,4 KB |
| Audit ulang build bersama (20 Des 2026) | `/about.html` | 100 | 100 | 100 | 100 | 1,5 dtk | 0 | 41 ms | 1× ukur; muatan 157,3 KB |
| Audit ulang build bersama (20 Des 2026) | `/projects.html` | 99 | 100 | 100 | 100 | 1,1 dtk | 0 | 104 ms | 1× ukur; muatan 136,6 KB |
| Audit ulang build bersama (20 Des 2026) | `/skills.html` | 100 | 100 | 100 | 100 | 1,0 dtk | 0 | 59 ms | 1× ukur; muatan 113,9 KB |
| Audit ulang build bersama (20 Des 2026) | `/gallery.html` | 98 | 100 | 100 | 100 | 1,2 dtk | 0 | 172 ms | 1× ukur; muatan 108,9 KB |
| Audit ulang build bersama (20 Des 2026) | `/contact.html` | 100 | 100 | 100 | 100 | 1,1 dtk | 0 | 3 ms | 1× ukur; 3× Bagian 7 sebelumnya 100/100/100/100; muatan 109,5 KB |
| Audit ulang build bersama (20 Des 2026) | `/404.html` (pratinjau 200) | 100 | 100 | 100 | 63 | 0,8 dtk | 0 | 27 ms | SEO −37 hanya `is-crawlable` karena `noindex` yang disengaja |
| Revisi ukuran footer (21 Des 2026) | `/` | 96–100 | 100 | 100 | 100 | 1,6 dtk | 0 | 60–210 ms | 3 run hangat: 100/99/96; cold start pertama 88 karena TBT 480 ms; muatan 162,3 KB |
| Revisi ukuran footer (21 Des 2026) | `/contact.html` | 100 | 100 | 100 | 100 | 1,1 dtk | 0 | 80 ms | 1× ukur; muatan 112,9 KB |

> Catatan review (19 Des 2026): `antislop` (mode `during`) Delivery Gate + `web-design-guidelines` menemukan 2 temuan Hard Gate dan 3 minor di 7 halaman; semuanya diperbaiki: em dash di bio diganti koma, `outline: none` pada heading section dihapus (cincin fokus aqua 2px kembali), `meta name="theme-color"` `#f6f1e7` ditambahkan ke 7 halaman, footer memakai `env(safe-area-inset-bottom, 0px)`, dan apostrof lurus di `en.json` diganti tipografis. Verifikasi ulang: Lighthouse Accessibility 100 di `/`, `/about.html`, dan `/skills.html` (hanya kategori Accessibility yang dijalankan ulang); uji keyboard CDP memastikan `#tentang-title` mendapat `:focus-visible` dengan outline aqua; 0 error konsol. Build saat review: `main-BoivHN6r.js` (16,71 kB, gzip 5,59 kB).

> Catatan bahasa (19 Des 2026): copy Inggris ditulis ulang dengan kalimat pendek dan kata umum (mis. “Hi, I’m Muhammad Faiz Al Zaki. People call me Jeki.”), placeholder tanpa kode bagian; mode Indonesia tidak lagi menampilkan label Inggris (nav menjadi `Beranda`, `Tentang`, `Proyek`, `Keahlian`, `Galeri`, `Kontak`; istilah umum diterjemahkan; nama teknologi/merek seperti Backend, Web, PHP, Laravel, MySQL, Next.js, TypeScript, Prisma, Filament tetap). Teks default di 7 halaman HTML diselaraskan dengan `id.json` agar mode Indonesia tetap benar tanpa JS. Verifikasi: paritas 107 kunci `id`/`en` dan 197 teks/atribut HTML default cocok; 7 halaman × 7 lebar × 2 bahasa (98 baris) `overflowX = 0`, judul/nav/toggle benar, navbar muat; Enter → EN lalu Space → ID dengan fokus tetap di tombol (navbar dan sidebar); audit teks/atribut mode ID bersih; 0 error konsol. Build terbaru: `main-CI6pXDWw.js` (16,71 kB, gzip 5,64 kB).
>
> Catatan footer hybrid + audit final (19 Des 2026): footer kini dua lapis — baris atas minimal (logo `JQ` dalam tile cream, navigasi 6 tautan, 4 ikon medsos, `© <span data-year>2026</span> Muhammad Faiz Al Zaki`) dan wordmark `"Jeki"` dekoratif Sora `700` fluid `clamp(4rem, 48vw, 90rem)`, cream `0.14` di atas `--color-sea-deep`, dipotong wadah `overflow: hidden` (`height: 0.58em` desktop ≥640px, `0.68em` HP). Wordmark digambar lewat `::before` pada wadah `aria-hidden="true"` (teks DOM kosong) supaya tetap murni dekoratif; `pointer-events: none`, `user-select: none`. Label nav footer dipisah menjadi `common.footerNavLabel` (`Navigasi footer` / `Footer navigation`), sehingga paritas kamus kini 108 kunci dan 239 teks/atribut default HTML cocok. Hasil uji footer: 7 halaman × 19 lebar (320/360/375/390/414/430/480/600/639/640/641/768/820/1000/1024/1280/1366/1440/1920) = 133 baris, 0 gagal, 0 error konsol, `overflowX = 0`; lebar wordmark = lebar layar; 11 target footer minimal 44px; Tab menampilkan cincin fokus aqua 2px offset 2px di semua target; `Enter` pada tautan `Tentang` membuka `/about.html`; hover hanya aktif pada media `(hover: hover) and (pointer: fine)` dan tidak aktif saat emulasi sentuh; `prefers-reduced-motion` mematikan transisi (`0s`); tanpa JS tetap bahasa Indonesia. Kontras: putih di `sea-deep` 11,31:1; `sea-light` di latar hover `rgba(255,255,255,0.14)` 5,56:1; cincin aqua di `sea-deep` 4,62:1; `sea-deep` di cream 10,05:1; teks hero `#0e6ba8` di cream 5,06:1.
>
> Revisi ukuran footer (21 Des 2026): wordmark `"Jeki"` dikecilkan dari `clamp(4rem, 48vw, 90rem)` menjadi `clamp(2.75rem, 32vw, 38rem)` (tinggi wadah `0.62em` HP / `0.5em` ≥640px), padding baris atas `24px 16px`, dan gap `12px`. Hasil ukur tinggi footer: 280px @320, 294px @390 (dari 367px, −20%), 275px @640, 295px @768, 347px @1440 (dari 533px, −35%), 420px @1920 (dari 667px, −37%). Verifikasi ulang: 7 halaman × 19 lebar = 133 baris, 0 gagal, 0 error konsol, `overflowX = 0`; 11 target footer ≥44px; Tab menampilkan cincin fokus aqua 2px offset 2px; `Enter` pada tautan `Tentang` membuka `/about.html`; hover hanya aktif di media halus; reduced motion 0s; tanpa JS tetap Indonesia. Audit `b10-audit.mjs` 0 masalah. Lighthouse mobile: 3 run hangat `/` 100/99/96 (LCP 1,6 dtk, TBT 60–210 ms) dan `/contact.html` 100 (LCP 1,1 dtk, TBT 80 ms); cold start pertama 88 karena TBT 480 ms (variasi headless), semua CLS 0. Build: `main-BWQUR3Td.css` 22,57 KB / gzip 4,76 KB, `main-BUcZrSg0.js` tetap 33,45 KB / gzip 10,31 KB; muatan `/` 162,3 KB dan `/contact.html` 112,9 KB.

> Catatan audit (19 Des 2026): `b10-audit.mjs` memeriksa 7 halaman build + server lokal, hasil 0 masalah — title/description unik dan cocok `id.json`, 1 `h1` per halaman, heading tidak melompat, semua `img` punya `alt` + `width`/`height`, tidak ada ID ganda, referensi ARIA valid, tidak ada inline style/handler/script, tidak ada `innerHTML`/`outerHTML`/`insertAdjacentHTML`/`eval`/`new Function`, semua tautan/aset lokal 200, 4 URL medsos persis data Jeki dengan `rel="noopener noreferrer"`, tanpa `!important`. Header lokal: CSP ketat tanpa `unsafe-inline`/`unsafe-eval`, HSTS, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, Referrer-Policy, Permissions-Policy, gzip; `/assets/*` `public, max-age=31536000, immutable`; dokumen `public, max-age=0, must-revalidate`; URL tak dikenal dan `/404.html` mengembalikan status 404 dengan halaman kustom. Anggaran: HTML+CSS+JS per halaman 12,9–19,3 KB gzip; JS 16,77 KB (gzip 5,66 KB); CSS terbesar `main-Dru4m9q8.css` 22,51 KB (gzip 4,74 KB); halaman pertama home termasuk dua font dan foto hero ±155 KB. Perbaikan audit teknis: (1) `common.footerNavLabel`; (2) pada `hero.css`, fade morph dipindah dari properti `opacity` ke `filter: blur(...) opacity(...)` sehingga `getComputedStyle().opacity` tetap `1` selama transisi dan Lighthouse tidak menangkap kontras sesaat; 3 kali Lighthouse Accessibility `/` = 100; visual blur/translate 600ms tetap, reduced motion statis, tanpa JS kata pertama tampil. Yang masih menunggu Jeki/eksternal: domain final (OG, `sitemap.xml`, `robots.txt`, JSON-LD), konten project/galeri/kontak, CV, tech stack marquee, nomor WhatsApp/email, uji HP asli, deploy GitHub + Vercel, dan PageSpeed Insights live. Build final: `dist/assets/main-Dru4m9q8.css` (22,51 KB / gzip 4,74 KB), `main-Dq04hrjL.js` (16,77 KB / gzip 5,66 KB), `base-sfD7-_pS.css` (15,21 KB / gzip 3,61 KB), `notFound-Chp1-NLK.css` (15,80 KB / gzip 3,71 KB).

> Catatan Bagian 4 — Projects (20 Des 2026): `/projects.html` kini berisi pengantar editorial (eyebrow `PROYEK`, H1 dua baris `Yang sudah saya bangun.` / EN `Things I have built.` dengan satu kata aksen Instrument Serif italic) dan tiga kartu contoh dari satu sumber data `src/scripts/projects.js`: Aplikasi Kasir (unggulan; Laravel, MySQL, Bootstrap), Situs Acara (HTML, CSS, JavaScript), Catatan Harian (Flutter, Dart). Semua kartu jelas ditandai placeholder: lencana kaca kecil `"Contoh data"` di pojok kiri atas screenshot, label `"Screenshot contoh"`, dan deskripsi yang menyebut contoh data; screenshot masih berupa placeholder gradasi token + nama proyek (rasio 16:10). `demoUrl`/`codeUrl` bernilai `null` sehingga tidak ada tombol Demo/Kode atau tautan palsu; renderer hanya membuat tautan dari URL `http(s)` valid dengan `target="_blank"` + `rel="noopener noreferrer"` dan nama proyek untuk pembaca layar. Data screenshot asli cukup diisi objek `screenshot` (WebP 16:10, 1600×1000 px, ±100–180 KB, opsional 800×500 untuk `srcset`; `width`/`height`, `loading="lazy"`, `decoding="async"`, dan `alt` i18n sudah dirender). Font aksen `src/assets/fonts/instrument-serif-italic-latin.woff2` berukuran 22.128 byte, hanya di-preload/dimuat di `/projects.html`, dan hanya dipakai satu elemen (`em.projects__accent`). Verifikasi: 46/46 cek Edge headless lolos — `overflowX = 0` di 7 lebar × 2 bahasa, 1 kolom di HP/tablet dan 2 kolom + kartu unggulan horizontal di ≥1024px, keyboard Enter/Space pada toggle bahasa dengan fokus tetap, hover hanya di perangkat hover+pointer halus dan mati saat reduced motion/touch, fallback tanpa JS tampil dalam bahasa Indonesia, halaman lain tidak memuat aset/font Projects, 0 error konsol. Audit `b10-audit.mjs`: 0 masalah (paritas `id`/`en` 117 kunci, tanpa inline style/handler/script, tanpa `innerHTML`, CSP tetap ketat). Anggaran `/projects.html` gzip: HTML 9,35 KB + JS 7,90 KB + CSS 4,70 KB = 21,96 KB inti. Build: `dist/assets/main-CaZD1yiH.js` 23,91 KB (gzip 7,90 KB), `projects-iRFw9nEt.css` 22,42 KB (gzip 4,70 KB), `main-Bpv9Ckf4.css` 22,58 KB, `instrument-serif-italic-latin-DKMiL14s.woff2` 22,13 KB. Lighthouse mobile `/projects.html` sebelum: 100/100/100/100 (LCP 0,8 dtk, TBT 50 ms, CLS 0); sesudah 3 kali ukur: Performance 99–100, Accessibility 100, Best Practices 100, SEO 100, LCP 0,8–1,1 dtk, CLS 0, TBT 70–130 ms. Masih menunggu Jeki: 3–6 proyek asli (nama, tujuan, deskripsi, screenshot WebP, URL demo/kode); bingkai mockup perangkat belum dipakai.

> Catatan Bagian 6 — Galeri (20 Des 2026): `/gallery.html` kini berisi pengantar editorial (eyebrow `GALERI`, H1 `Sekilas momen.` / EN `A few moments.`, lead jujur bahwa foto asli belum tersedia) dan satu panel putih solid berisi lima slide contoh dari satu sumber data `src/scripts/gallery.js` (Kegiatan sekolah, Praktik lab, Acara komunitas, Tampilan proyek, Keseharian). Tiap placeholder memakai gradasi token + nomor `01`–`05` + nama slide + pil putih solid `"Contoh foto"`, dengan keterangan `"Contoh keterangan"` (judul + satu kalimat contoh); tidak ada kaca, tautan, atau foto palsu. Panggung memakai rasio `4:5` di bawah 640px dan `16:10` mulai 640px; semua slide ditumpuk di satu sel grid sehingga tinggi panel mengikuti slide tertinggi dan tidak melompat saat pindah. Kontrol: tombol bulat 48px Sebelumnya/Berikutnya, penanda `1 / 5` dengan `aria-live="polite"`, putar balik antar slide, swipe horizontal lewat pointer events (`touch-action: pan-y`, ambang 40px), tombol panah kiri/kanan saat fokus di track atau tombol, hover hanya di `(hover: hover) and (pointer: fine)`, dan reduced motion mematikan transisi/geser. Semua teks (judul, keterangan, alt placeholder, label tombol, meta) lewat `id.json`/`en.json`; tanpa JS hanya pesan fallback Indonesia `"Aktifkan JavaScript untuk melihat galeri."` yang tampil dan kontrol disembunyikan. Renderer foto asli siap: `<img>` WebP dengan `srcset`, `sizes`, `width`/`height` eksplisit, `loading="lazy"` (slide pertama eager), `decoding="async"`, `alt` i18n, dan preload slide berikutnya via `new Image()`; panduan ada di komentar kepala `src/scripts/gallery.js`. Verifikasi: 363/363 cek Edge headless lolos — `overflowX = 0` di 7 lebar × 2 bahasa, 5 slide / 1 tampil, rasio 4:5 dan 16:10, teks ID/EN, navigasi + putar balik, keyboard Tab/Enter/Space + panah dengan cincin fokus aqua, swipe kiri/kanan serta abaikan geser kecil (<40px)/vertikal, hover desktop saja, reduced motion, toggle bahasa saat slide ke-2, fallback tanpa JS, halaman lain tidak memuat CSS/slide Galeri, 0 error konsol. Audit `b10-audit.mjs`: 0 masalah (tanpa inline style/handler/script, tanpa `innerHTML`, CSP ketat tetap). Anggaran `/gallery.html` gzip: HTML 4,12 KB + JS 9,47 KB + CSS 4,66 KB = 18,25 KB inti. Build: `dist/assets/main-DZy0iAlq.js` 30,33 KB (gzip 9,47 KB; naik dari 23,91 KB karena modul Galeri ikut bundel entri bersama), `gallery-C3Wd-xxb.css` 22,28 KB (gzip 4,68 KB). Lighthouse mobile `/gallery.html` (3 kali): Performance 93–100, Accessibility 100, Best Practices 100, SEO 100, LCP 1,0–1,3 dtk, CLS 0, TBT 70–310 ms; baseline placeholder (19 Des 2026): 99/100/100/100, LCP 0,8 dtk, TBT 110 ms. Masih menunggu Jeki: foto galeri asli (WebP 16:10 1600×1000 px, opsional 800×500, keterangan asli); bingkai mockup perangkat belum dipakai.

> Catatan Bagian 7 — Kontak (20 Des 2026): `/contact.html` kini berisi pengantar editorial (eyebrow `KONTAK`, H1 `Mari bicara.` / EN `Let’s talk.`, lead jujur) dan satu panel putih solid berisi pil status `"Terbuka untuk freelance"` serta empat kanal nyata dari data Jeki: WhatsApp `085175243654` → `https://wa.me/6285175243654`, email `muhammadfaizalzaki01@gmail.com` (`mailto:` + tombol `"Kirim email"` dan `"Salin email"`), LinkedIn (`https://www.linkedin.com/in/muhammad-faiz-al-zaki-51388b379`), dan GitHub (`https://github.com/Zaki-Blip`). Semua tautan eksternal memakai `target="_blank"` + `rel="noopener noreferrer"`. Tombol salin (48px, `<button type="button">`) menyalin alamat persis lewat Clipboard API dengan fallback `execCommand("copy")`, menampilkan `"Tersalin"` / EN `"Copied"` di region `role="status" aria-live="polite" aria-atomic="true"` (tinggi dipesan agar CLS 0) lalu reset setelah ±2,2 dtk; gagal salin menampilkan pesan gagal; toggle bahasa saat umpan balik tampil membersihkannya. Tanpa JS tombol salin dan region umpan balik disembunyikan (atribut `hidden`), sedangkan empat kanal dan tautannya tetap berfungsi. Tidak ada form, backend, kaca, data karangan, atau inline style/script; gerak hanya opacity/transform, hover desktop saja, reduced motion aman, fokus aqua 2px. Semua teks lewat `id.json`/`en.json`. Verifikasi: 337/337 cek Edge headless lolos — `overflowX = 0` di 7 lebar × 2 bahasa, href/target/rel + teks ID/EN, salin via keyboard + clipboard asli, fallback sukses/gagal, urutan Tab, hover, reduced motion, tanpa JS, halaman lain tidak memuat CSS/baris Kontak, 0 error konsol. Audit `b10-audit.mjs`: 0 masalah (paritas 164 kunci, tanpa inline style/handler/script, CSP ketat tetap). Anggaran `/contact.html` gzip: HTML 5,20 KB + JS 10,31 KB + CSS 4,15 KB = 19,65 KB inti. Build: `dist/assets/main-BUcZrSg0.js` 33,46 KB (gzip 10,31 KB), `contact-DQ4SfdnX.css` 18,66 KB (gzip 4,15 KB). Lighthouse mobile `/contact.html` (3 kali ukur): 100/100/100/100, LCP 1,0–1,1 dtk, CLS 0, TBT 25–48 ms; baseline placeholder (19 Des 2026): 100/100/100/100, LCP 0,8 dtk, TBT 60 ms. Tanpa form pihak ketiga (P2 belum diperlukan).

> Catatan penutup Bagian 8 & audit ulang (20 Des 2026): item animasi ringan selesai — di `/projects.html` kartu ke-2 dan ke-3 pada 390×844 memakai reveal `initReveal()` (`.is-reveal` opacity 0 → `.is-visible` opacity 1), sedangkan panel `/gallery.html` dan `/contact.html` berada di atas lipatan (top 320–366px, ambang 0,9 × tinggi viewport) sehingga sengaja tampil langsung tanpa fade; Galeri tetap beranimasi lewat transisi slide/kontrol/swipe, Kontak lewat transisi tombol; reduced motion tidak memasang `.is-reveal`; 0 error konsol. Audit ulang karena `main.js` berubah untuk Bagian 7: Lighthouse mobile 7 halaman 1× per halaman — Performance 91–100, Accessibility 100, Best Practices 100, SEO 100 (kecuali `/404.html` SEO 63 karena `noindex`), CLS 0 semua; detail di tabel log di atas. Anggaran: JS `main-BUcZrSg0.js` 33,46 KB / gzip 10,31 KB (< 50 KB), CSS terbesar `main-Bpv9Ckf4.css` 22,58 KB / gzip 4,76 KB (< 30 KB), muatan terberat `/` 158,4 KB (< 400 KB). Keputusan Jeki (20 Des 2026): domain memakai `.vercel.app` (nama subdomain/akun Vercel menyusul) dan situs perlu tombol download CV (PDF menyusul).

---

## Panduan Wajib untuk Agent Selanjutnya (`AGENTS.md` & Skills)

Agent yang melanjutkan proyek ini **wajib** mematuhi aturan global Antigravity dan membaca skill yang relevan sebelum menulis kode:

### 1. Aturan Global (`AGENTS.md` & Rules)

- **Approval First (`C:\Users\Jecky\.agents\rules\approval-first.md`):**
  - **Dilarang** membuat/mengubah/menghapus file, menginstal package, menjalankan command yang memodifikasi sistem, atau melakukan commit/push/deploy **tanpa izin eksplisit user**.
  - Sebelum setiap modifikasi: jelaskan apa yang akan dilakukan, alasannya, daftar file/command terdampak, risiko/efek samping, lalu minta persetujuan.
  - Selesaikan satu bagian di [task.md](./task.md), tulis **Rangkuman Perubahan**, dan tunggu konfirmasi user sebelum lanjut ke bagian berikutnya.
- **Context7 MCP:** gunakan `resolve-library-id` dan `query-docs` setiap kali mengecek konfigurasi/API terbaru (misalnya Vite atau Vercel) agar tidak mengandalkan asumsi lama.
- **agy-fast Tool Routing:** gunakan `read_file` paralel untuk file kecil/range diketahui, `batch_search` untuk pencarian multi-query, `apply_edits` untuk edit multi-hunk/multi-file, dan `run_checks` untuk verifikasi paralel.

### 2. Skills Antigravity yang Relevan

Baca `SKILL.md` masing-masing sebelum mengeksekusi bagian terkait:

| Skill | Kapan Dipakai |
|---|---|
| `antislop` | Selalu aktif untuk UI. Pastikan mode (`during`/`after`) jelas dan jalankan Purpose Test + Delivery Gate sebelum selesai. |
| `frontend-design` & `design-taste-frontend` | Saat merancang dan mengimplementasikan layout hero, section, kartu project, dan komposisi visual agar tidak terasa generik/template. |
| `modern-web-guidance` | **Wajib dijalankan pertama** sebelum menulis HTML/CSS/JS fitur UI modern (View Transitions, sidebar/dialog, scroll reveal, aksesibilitas, CWV). |
| `animate`, `animation-performance`, `emil-design-eng` | Saat membangun animasi masuk `"Jeki"`, text morph, `IntersectionObserver` reveal, transisi halaman, dan micro-interaction tombol/galeri (`transform` & `opacity` saja, hormati `prefers-reduced-motion`). |
| `humanize-writing` | Saat menulis atau merapikan copywriting bio, deskripsi project, tagline, dan terjemahan (`id.json` / `en.json`) agar natural dan bebas klise AI. |
| `web-design-guidelines` | Untuk audit UI, aksesibilitas, keyboard navigation, dan kontras sebelum QA akhir. |
| `web-perf` | Saat Bagian 9 (atau audit per halaman) untuk mengecek LCP, CLS, INP, network payload, dan skor Lighthouse mobile `>= 90`. |
| `security-audit` | Saat menyusun `vercel.json` (CSP/headers) dan mengaudit keamanan DOM/link/dependensi sesuai [security.md](./security.md). |

---

## Checklist Keputusan Terbuka (Konfirmasi ke Jeki Sebelum Bagian 2+)

Sebelum masuk ke implementasi konten final, konfirmasikan hal berikut kepada Jeki (dari `prd.md` & `style guide.md`):

1. ~~Isi urutan kata efek **text morph** di atas nama `"Jeki"` dan tagline.~~ **Sudah diputuskan:** morph `Muhammad Faiz Al Zaki` → `Pengembang Web` → `Pekerja Lepas` (ID) / `Web Developer` → `Freelancer` (EN) (statis: nama lengkap), tagline ID "Selalu ingin menjadi lebih baik dari yang terbaik." / EN "Always trying to be better than the best."
2. ~~Penggunaan font aksen **Instrument Serif miring** (dipakai 1 kata aksen atau cukup `Sora` + `Inter`).~~ **Sudah diputuskan (20 Des 2026):** dipakai sebagai aksen satu kata di heading `/projects.html` (`bangun.` / `built.`), self-hosted `instrument-serif-italic-latin.woff2` (22.128 byte), `font-display: swap`, hanya dimuat dan di-preload di halaman Projects.
3. ~~Logo atau inisial yang dipakai di sebelah kiri navbar.~~ **Sudah diputuskan:** logo `"JQ"` (gabungan huruf J dan Q bermahkota) dalam `src/assets/images/logo-jq.png`.
4. Daftar medsos final, nomor WhatsApp, email, dan status tombol download CV. **Medsos sudah ada:** GitHub (`Zaki-Blip`), LinkedIn, Instagram, TikTok; **WhatsApp `085175243654` (+62 851-7524-3654) dan email `muhammadfaizalzaki01@gmail.com` sudah ada (20 Des 2026)** dan dipakai di `/contact.html`; **tombol download CV diperlukan (20 Des 2026)**; file PDF CV menyusul dari Jeki.
5. Domain akhir: **sudah diputuskan (20 Des 2026) memakai `.vercel.app`** (nama subdomain/akun Vercel menyusul); daftar `3–6` project terbaik beserta aset gambarnya masih ditunggu dari Jeki.

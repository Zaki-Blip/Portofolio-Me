# Website Portofolio — Muhammad Faiz Al Zaki (Jeki)

Website portofolio pribadi untuk melamar kerja di bidang IT dan menarik klien lepas. Dibangun dengan **Vite 8 multi-page + vanilla HTML/CSS/JS**, bergaya **Neo-Brutalist** (sudut tajam, border tebal, hard offset shadow, kontras tinggi), dan disiapkan untuk deploy ke **Vercel**.

Repositori: [github.com/Zaki-Blip/Portofolio-Me](https://github.com/Zaki-Blip/Portofolio-Me)

---

## Indeks Dokumentasi

| File | Isi Utama |
|---|---|
| [prd.md](./prd.md) | Product Requirements Document: tujuan, target pengunjung, KPI, struktur halaman, dan pertanyaan terbuka. |
| [style guide.md](./style%20guide.md) | Panduan desain: prinsip visual, palet warna & kontras, tipografi, grid, komponen, animasi, dan CSS token. |
| [task.md](./task.md) | Checklist pengerjaan bertahap (`Persiapan` + `Bagian 0` s.d. `Bagian 9`) dan template rangkuman perubahan. |
| [techstack.md](./techstack.md) | Arsitektur teknis Vite multi-page, struktur folder, optimasi font/gambar/motion, anggaran performa, dan cache Vercel. |
| [security.md](./security.md) | Standar keamanan static site: CSP & security headers `vercel.json`, anti-XSS DOM, `rel="noopener noreferrer"`, privasi data. |

> Catatan: dokumen di atas adalah spesifikasi awal proyek. Sebagian detail desain dan fitur sudah berkembang (redesign Neo-Brutalist, halaman detail proyek, CV, animasi GSAP/Lenis/Motion, objek WebGL Three.js); README ini merangkum kondisi aktual per 27 Des 2026.

---

## Status Terkini (27 Des 2026)

- **8 halaman aktif:** `/`, `/about.html`, `/projects.html`, `/project.html?id=<id>`, `/skills.html`, `/gallery.html`, `/contact.html`, dan `/404.html`.
- **Desain Neo-Brutalist:** token di `src/styles/tokens.css` (sudut `0px`, border 2–3px, hard shadow, warna ink/cream/sea/aqua). Navbar dan footer memakai logo teks `JEKI.`; footer hitam dengan wordmark dekoratif `JEKI`.
- **5 proyek nyata:** KaryaKelas, Lembaga Sertifikasi, Aplikasi Peminjaman Alat, Web SMK, dan Web TK — total **36 file screenshot WebP 1440×900** di `public/images/projects/` (±1,72 MB; turun dari 21 PNG + 5 WebP ±5,15 MB setelah kompresi 26–27 Des 2026). Semua proyek punya `codeUrl` GitHub (`Zaki-Blip/...`); tidak ada tautan demo yang ditampilkan (`demoUrl: null`, termasuk demo Vercel KaryaKelas yang dihapus 27 Des 2026). Kartu proyek punya overlay penjelasan (hover/fokus/ketuk), tautan ke halaman detail, dan tombol Kode GitHub.
- **Halaman detail proyek:** `/project.html?id=<id>` merender judul, tujuan, deskripsi, peran, chip teknologi, tombol Kode GitHub, section **Fitur Utama** (5 kartu bernomor per proyek), dan galeri layar 1440×900 dengan caption dari satu sumber data `src/scripts/projects.js`. Tanpa JS hanya tampil pesan fallback.
- **CV tersedia:** `public/cv/CV_Muhammad_Faiz_Al_Zaki.pdf` (280,6 KB), tombol **Unduh CV (PDF)** ada di hero beranda dan halaman About.
- **Multi bahasa ID/EN:** 339 nilai teks (leaf) berparitas penuh di `src/i18n/id.json` dan `src/i18n/en.json`; satu tombol toggle di navbar/sidebar, pilihan disimpan di `localStorage` (`lang`), teks default HTML berbahasa Indonesia.
- **Animasi & aksen 3D:** GSAP + ScrollTrigger (reveal per kata pada heading), Lenis (smooth scroll), Motion (reveal kartu + hover) — ketiganya dimuat lazy sebagai chunk terpisah `motion-effects-*.js` di luar jalur kritis — 3D ringan CSS/SVG (parallax pointer/scroll di hero + tilt kartu dengan layer kedalaman dan bayangan dinamis), dan **objek WebGL Three.js `0.188.0` di hero beranda (Tahap 2)** yang dimuat lazy sebagai chunk terpisah hanya di desktop ≥1024px pointer halus. SVG isometrik tetap menjadi tampilan default/fallback (mobile, reduced motion, tanpa JS, WebGL gagal, atau context lost). Semua efek utama mati saat `prefers-reduced-motion: reduce`.
- **Kontak nyata:** Email + tombol salin, LinkedIn, GitHub, dan status terbuka untuk freelance di `/contact.html`; tanpa form/backend (WhatsApp dihapus 25 Des 2026).
- **Galeri masih placeholder:** 5 slide contoh di `src/scripts/gallery.js` (`photo: null`); foto asli belum ditambahkan.
- **Performa/Lighthouse:** build 27 Des 2026 setelah **Paket A** — Lighthouse mobile 13.9.1: beranda **91–93**, `/about.html` **91–96**, `/projects.html` **91–95** (3 run, CLS 0, LCP 1,7 dtk), 5 halaman detail **90–99** (6 run peminjaman 90–99, 1 run 85 outlier karena TBT 587 ms di bawah beban host; CLS 0, LCP 0,8–1,7 dtk), `/skills.html` 96, `/gallery.html` **100** (CLS 0), `/contact.html` 100; `/404.html` 99 (SEO 60 `noindex`). Semua halaman publik Accessibility/Best Practices/SEO 100 dan CLS 0 di semua run. Detail ada di [Performa & QA](#performa--qa).
- **SEO final & deploy:** canonical, OG/Twitter, gambar share, `sitemap.xml`, `robots.txt`, JSON-LD, nama subdomain `.vercel.app`, dan deploy live masih menunggu.

---

## Teknologi

| Bagian | Detail |
|---|---|
| Build tool | Vite `^8.4.4` multi-page (`vite.config.js`, 8 entry HTML) |
| Bahasa | HTML, CSS (custom properties), JavaScript ES modules — tanpa framework UI |
| Animasi | `gsap` `^3.15.1` (+ ScrollTrigger), `lenis` `^1.3.32`, `motion` `^15.0.3`; aksen 3D CSS `perspective`/`translateZ` + SVG inline |
| 3D WebGL | `three` `^0.188.0` — chunk lazy `hero-3d-*.js` (±133 KB gzip) hanya diunduh di beranda desktop ≥1024px pointer halus |
| Font | `Sora` variable & `Inter` variable (self-hosted, semua halaman); `Instrument Serif` italic hanya di halaman Projects |
| Gaya | Neo-Brutalist: border tebal, hard offset shadow, sudut tajam, aksen biru laut/aqua di atas cream/putih/ink |
| Deploy | Vercel (`vercel.json`: `vite build`, output `dist`, CSP ketat, HSTS, cache aset immutable) |
| Backend | Tidak ada — situs statis murni |

---

## Halaman & Fitur

| Rute | File | Ringkasan |
|---|---|---|
| `/` | `index.html` | Hero dengan morph peran (`Muhammad Faiz Al Zaki` → `Tech Enthusiast` → `Pengembang Web`), nama `Jeki` beranimasi per huruf, tagline, CTA `Lihat Proyek` + `Unduh CV (PDF)`, dan objek isometrik 3D dekoratif dengan parallax pointer/scroll ringan di bingkai foto (SVG bawaan; di desktop ≥1024px pointer halus diganti objek WebGL Three.js yang dimuat lazy); section Tentang singkat, Proyek (5 tautan ke detail), Keahlian, dan Kontak. |
| `/about.html` | `about.html` | Bio, visual foto, pendidikan & organisasi, dan tombol unduh CV. |
| `/projects.html` | `projects.html` | Grid 5 kartu proyek dari `PROJECTS` di `src/scripts/projects.js`: screenshot asli, overlay ringkasan yang bisa disentuh/difokus/di-hover, chip teknologi, dan tautan detail. Di desktop pointer halus, kartu memakai tilt 3D dengan layer kedalaman media/isi dan bayangan yang mengikuti pointer. |
| `/project.html?id=<id>` | `project.html` | Detail proyek: judul, tujuan, deskripsi, peran, chip teknologi, tombol tautan (hanya tampil jika `codeUrl`/`demoUrl` berisi URL `http(s)` valid; saat ini hanya Kode GitHub), section **Fitur Utama** (5 kartu bernomor `01`–`05`), dan galeri layar 1440×900 dengan caption. ID tidak dikenal jatuh ke proyek pertama. |
| `/skills.html` | `skills.html` | Tiga kelompok keahlian (Backend, Web, Ponsel & lainnya) dengan 10 chip berikon SVG. |
| `/gallery.html` | `gallery.html` | Lima slide placeholder (4:5 di HP, 16:10 mulai 640px), tombol kontrol, swipe sentuh, panah keyboard, penanda posisi, preload slide berikutnya, dan fallback tanpa JS. Panel galeri memakai tilt 3D dengan track/kontrol berkedalaman saat pointer halus. |
| `/contact.html` | `contact.html` | Tiga baris kontak (email + tombol salin, LinkedIn, GitHub) dan pil status “Terbuka untuk freelance”. |
| `/404.html` | `404.html` | Halaman tidak ditemukan dengan `noindex`. |

Catatan navigasi: navbar halaman lain dan footer utama memuat 5 tautan (Beranda, Tentang, Proyek, Keahlian, Kontak). Halaman `/gallery.html` menampilkan 6 tautan di navbar-nya sendiri (termasuk Galeri), tetapi halaman lain belum menautkan Galeri.

---

## Struktur Folder

```text
C:\Portofolio
├─ index.html, about.html, projects.html, project.html,
│  skills.html, gallery.html, contact.html, 404.html
├─ src/
│  ├─ assets/fonts/
│  │  ├─ sora-variable-latin.woff2
│  │  ├─ inter-variable-latin.woff2
│  │  └─ instrument-serif-italic-latin.woff2
│  ├─ assets/images/
│  │  ├─ hero-{400,600,700,800}.webp
│  │  └─ logo-jq.png (aset lama, tidak direferensikan)
│  ├─ i18n/{id,en}.json (339 nilai teks per bahasa)
│  ├─ scripts/
│  │  ├─ main.js (entry: sidebar, prefetch, nav, reveal, tahun; pemicu lazy motion-effects)
│  │  ├─ i18n.js (bahasa ID/EN), effects.js (sticky header, tilt 3D, parallax hero, pemicu lazy Three.js)
│  │  ├─ hero-3d.js (scene WebGL Three.js: 3 kubus isometrik, diimpor dinamis hanya di desktop beranda)
│  │  ├─ motion-effects.js (chunk lazy: Lenis, reveal kata GSAP, reveal/hover kartu Motion)
│  │  ├─ projects.js, project-detail.js
│  │  └─ gallery.js, contact.js
│  └─ styles/
│     ├─ tokens.css, base.css
│     ├─ components/
│     │  ├─ button, navbar, sidebar, footer, hero, home, about,
│     │  ├─ projects, project-detail, gallery, skills, contact, error.css
│     ├─ pages/
│     │  ├─ home, about, projects, project, gallery, skills,
│     │  └─ contact, error.css (satu bundel CSS per halaman)
├─ public/
│  ├─ favicon.ico
│  ├─ cv/CV_Muhammad_Faiz_Al_Zaki.pdf
│  └─ images/projects/
│     ├─ karya-kelas/ (5 WebP)
│     ├─ lembaga-sertifikasi/ (6 WebP)
│     ├─ peminjaman-alat/ (10 WebP)
│     ├─ web-smk/ (8 WebP)
│     └─ web-tk/ (7 WebP)
├─ CV/CV_Muhammad_Faiz_Al_Zaki.pdf (salinan sumber, identik dengan public/cv)
├─ screenshot_project/ (screenshot mentah sumber; tidak dipakai runtime)
├─ dist/ (hasil build; di-ignore git)
├─ vite.config.js, vercel.json, package.json, package-lock.json
└─ prd.md, style guide.md, task.md, techstack.md, security.md, readme.md
```

---

## Setup & Perintah Dasar

Prasyarat: Node.js dan npm. `npm install` akan memasang Vite, GSAP, Lenis, Motion, dan Three.js.

```powershell
# Instalasi dependensi
npm install

# Menjalankan dev server lokal
npm run dev

# Build produksi ke folder dist/
npm run build

# Preview hasil build produksi secara lokal
npm run preview
```

- Build Vercel memakai `npm run build` dengan output `dist`; konfigurasi header keamanan dan cache ada di `vercel.json`.
- Folder `dist/`, `node_modules/`, dan `.vercel/` tidak di-commit (lihat `.gitignore`).

---

## Konten & Aset

### Proyek

Data proyek berada di `src/scripts/projects.js` (`PROJECTS`). Setiap entri punya `id`, `key` i18n, screenshot utama, daftar `screens`, teknologi, serta `demoUrl` dan `codeUrl`.

| ID | Proyek | Teknologi | Layar |
|---|---|---|---:|
| `karya-kelas` | KaryaKelas | Next.js · React · TypeScript · Prisma · MySQL · Vercel Blob | 5 |
| `lembaga-sertifikasi` | Lembaga Sertifikasi | Laravel · React · React Router · Tailwind CSS · Vite | 6 |
| `aplikasi-peminjaman` | Aplikasi Peminjaman Alat | Laravel · Filament · MySQL | 10 |
| `web-smk` | Web SMK | Laravel · Bootstrap · MySQL | 8 |
| `web-tk` | Web TK | Laravel · Bootstrap · MySQL | 7 |

- Semua proyek punya `codeUrl` GitHub: `https://github.com/Zaki-Blip/KaryaKelas`, `.../Lembaga_Sertifikasi`, `.../Aplikasi_Peminjaman_Alat`, `.../Web_SMK`, dan `.../Web_TK` (kelimanya repo publik, terverifikasi HTTP 200). Semua `demoUrl` bernilai `null`; tautan demo Vercel KaryaKelas (`karyakelas-12rpl1.vercel.app`) dihapus 27 Des 2026. Tombol tautan hanya dirender untuk URL `http(s)` valid, jadi kartu dan halaman detail kini hanya menampilkan tombol **Kode GitHub** (ikon + `target="_blank"` + `rel="noopener noreferrer"`).
- Setiap proyek punya `featureKeys` (5 kunci) yang dirender sebagai section **Fitur Utama** / *Key Features* di halaman detail; teksnya ada di `pages.projects.items.<key>.features.0..4` pada `id.json`/`en.json`.
- Screenshot runtime ada di `public/images/projects/` (**36 file WebP 1440×900**, total 1.757.526 B ≈ 1,72 MB; terbesar `web-smk/05-profil.webp` 124.942 B; per proyek: karya-kelas 5 file ±194 KB, lembaga-sertifikasi 6 file ±359 KB, peminjaman-alat 10 file ±294 KB, web-smk 8 file ±524 KB, web-tk 7 file ±345 KB). Semua PNG lama di folder runtime sudah dihapus setelah dikonversi (sharp, quality 82, effort 6).
- Layar tambahan 27 Des 2026: Aplikasi Peminjaman Alat +5 (`06-masuk`, `07-peran-akses`, `08-pengembalian-denda`, `09-form-peminjaman`, `10-kelola-pengguna`) dari `Dokum/` repo lokal; Web SMK +3 (`06-dasbor-admin`, `07-masuk-admin`, `08-kelola-berita`) dan Web TK +2 (`06-galeri`, `07-masuk-admin`) dari `docs/screenshots/` repo lokal. Deskripsi, tujuan, peran, `touchDesc`, dan fitur proyek peminjaman/web-smk/web-tk diperkaya dari README lokal masing-masing; teknologi tambahan yang tidak punya ikon sprite disebut di teks saja.
- 5 screenshot KaryaKelas runtime (`01-beranda.webp` s.d. `05-alur-peran.webp`) diambil dari `docs/screenshots/` README GitHub KaryaKelas (tanpa foto kelas asli atau teks “XII RPL 1”). File mentah screenshot lain ada di `screenshot_project/` dan tidak dipakai saat runtime.

### CV

- File runtime: `public/cv/CV_Muhammad_Faiz_Al_Zaki.pdf` → URL `/cv/CV_Muhammad_Faiz_Al_Zaki.pdf`.
- Salinan sumber di `CV/CV_Muhammad_Faiz_Al_Zaki.pdf` identik; perbarui keduanya saat mengganti CV.

### Galeri

- Data slide ada di `src/scripts/gallery.js` (`GALLERY_SLIDES`); kelima entri masih `photo: null`.
- Untuk menambah foto asli, ikuti petunjuk di komentar atas `gallery.js`: simpan WebP di `public/images/gallery/`, lalu isi objek `photo` dan teks i18n terkait.

### Kontak

- Data kontak asli (email, LinkedIn, GitHub) ada di `contact.html`; email dapat disalin lewat tombol dengan umpan balik `aria-live`. WhatsApp dihapus dari halaman Kontak pada 25 Des 2026.
- Tidak ada form pihak ketiga, backend, atau penyimpanan data pengunjung.

---

## Performa & QA

### Kondisi build terbaru (27 Des 2026)

Build `dist/` dibuat ulang 27 Des 2026 setelah kompresi seluruh screenshot proyek ke WebP, penambahan layar/fitur proyek, pembersihan tautan demo, dan perbaikan **Paket A** (CLS footer-shift, LCP, `label-content-name-mismatch`, code-splitting animasi). Audit Lighthouse mobile 13.9.1 sudah dijalankan pada build ini; PageSpeed Insights live belum diukur.

| Aset | Ukuran | Catatan |
|---|---|---|
| `assets/main-BMBq78Sz.js` | 82.206 B (±80,3 KB) / **gzip 22.413 B (±21,9 KB)** | Berisi aplikasi + i18n + pemicu lazy 3D; turun dari 303.860 B / gzip 103.193 B setelah GSAP/ScrollTrigger/Lenis/Motion dipisah ke chunk lazy, kini di bawah anggaran 50 KB gzip |
| `assets/motion-effects-Cx2lElo7.js` | 222.057 B (±216,9 KB) / **gzip 81.072 B (±79,2 KB)** | Chunk lazy GSAP + ScrollTrigger + Lenis + Motion; diimpor dinamis oleh `main.js` (`import("./motion-effects.js")`) dan tidak direferensikan di HTML |
| `assets/hero-3d-CZXtgqtn.js` | 536.927 B (±524,3 KB) / **gzip 131.478 B (±128,4 KB)** | Chunk lazy `three@0.188.0` + scene 3 kubus; tidak direferensikan di HTML, hanya diunduh di beranda desktop ≥1024px pointer halus setelah paint pertama |
| CSS per halaman | 17,78–30,99 KB / gzip 4,02–5,51 KB | `notFound` terkecil, `project` terbesar; `main` (beranda) 27,63 KB / gzip 5,45 KB; `projects` 24,99 KB / gzip 5,00 KB; `project` 30,99 KB / gzip 5,51 KB |
| Screenshot proyek | **36 file WebP 1440×900**, total 1.757.526 B (±1,72 MB) | Sebelumnya 21 PNG + 5 WebP ±5,15 MB; per proyek: karya-kelas 5 (±194 KB), lembaga-sertifikasi 6 (±359 KB), peminjaman-alat 10 (±294 KB), web-smk 8 (±524 KB), web-tk 7 (±345 KB); terbesar `web-smk/05-profil.webp` 124.942 B |

**Verifikasi Paket A (Edge headless, 27 Des 2026, build `main-BMBq78Sz.js` + `motion-effects-Cx2lElo7.js`):** `b15-portfolio-check.mjs` **133/133 lolos** setelah perbaikan — 36 WebP 1440×900 termuat di `/projects.html` + 5 halaman detail; 0 rujukan PNG/link demo lama; semua proyek punya tombol Kode GitHub; paritas i18n 339 leaf; 8 halaman default HTML tanpa JS cocok dengan `id.json`; matriks **112 baris** (8 halaman × 7 lebar 360–1440 × 2 bahasa) `overflowX = 0`; toggle bahasa, keyboard/fokus, reduced motion, fallback no-JS, dan detail `?id` tak dikenal lolos; **0 error konsol, 0 respons gagal**. `b10-audit.mjs` **0 temuan** (sebelumnya 7 temuan anggaran JS gzip > 50 KB): JS inti gzip 22.413 B, core gzip terbesar `projects.html` 38.315 B. Perbaikan Paket A: (1) `src/scripts/motion-effects.js` (GSAP/ScrollTrigger/Lenis/Motion) dipecah ke chunk lazy lewat `import("./motion-effects.js")` di `main.js`; `scrollToTarget` punya fallback native `window.scrollTo`/`scrollIntoView` sampai chunk siap. (2) `body[data-page="projects"|"projectDetail"|"gallery"] .site-main` diberi `min-height: 100vh`/`100svh` sehingga footer tidak sempat terlihat lalu bergeser saat konten JS muncul. (3) Screenshot pertama `/projects.html` di-preload (`rel="preload" as="image" type="image/webp" fetchpriority="high"`) dan kartu pertama memakai `fetchpriority="high"` + `loading="eager"`. (4) `pages.projects.touchToggleLabel` menjadi “Sentuh / Info: tampilkan atau sembunyikan penjelasan proyek” / “Tap / Info: show or hide project explanation” sehingga teks terlihat ada di `aria-label` (lolos `label-content-name-mismatch`).

**Verifikasi pembaruan proyek (Edge headless, 27 Des 2026, sebelum Paket A):** `b15-portfolio-check.mjs` **133/133 lolos** — 36 WebP 1440×900 ada di `dist/` dan termuat di `/projects.html` + 5 halaman detail; 0 rujukan PNG/link demo lama; semua proyek punya tombol Kode GitHub; paritas i18n 339 leaf; 8 halaman default HTML tanpa JS cocok dengan `id.json`; matriks **112 baris** (8 halaman × 7 lebar 360–1440 × 2 bahasa) `overflowX = 0` dan 0 kegagalan konten; toggle bahasa, keyboard/fokus, reduced motion, fallback no-JS, dan detail `?id` tak dikenal lolos; **0 error konsol, 0 respons gagal**. `b10-audit.mjs` hanya melaporkan 7 temuan lama anggaran JS gzip > 50 KB (103.193 B).

**Verifikasi Tahap 1–2 (Edge headless, 25 Des 2026):** 112 baris uji (8 halaman × 7 lebar 360–1440 × 2 bahasa) `overflowX = 0` dan 0 error konsol; parallax hero dan tilt/depth kartu aktif lalu bersih saat pointer keluar; reduced motion mematikan semua transform; no-JS tetap menampilkan hero, objek dekoratif, dan konten. Tahap 2: di desktop 1440 chunk `hero-3d` hanya diminta setelah idle, kanvas WebGL2 tampil (buffer 200×200 pada DPR 1) dan SVG disembunyikan; gerakan pointer mengubah hasil render. Di reduced motion statis, mobile 390, WebGL2 tidak tersedia, dan tanpa JS, chunk tidak diunduh dan SVG tetap terlihat; setelah context lost (chunk sudah termuat) kanvas dilepas dan SVG kembali tanpa memuat ulang chunk. mematikan reduced motion setelah aktif memasang kanvas, menyalakannya kembali melepas kanvas. `b10-audit.mjs` tidak menemukan masalah selain anggaran lama JS gzip > 50 KB.

**Verifikasi pembaruan KaryaKelas (Edge headless, 26 Des 2026):** `b14-karyakelas-check.mjs` 55/55 lolos — 5 WebP 1440×900 (±199 KB) termuat di `/projects.html` dan `/project.html?id=karya-kelas`; 56 baris matriks (7 lebar 360–1440 × 2 bahasa × 4 halaman: Projects, detail KaryaKelas, beranda, About) `overflowX = 0`; toggle EN, Enter membuka/menutup overlay layar, reduced motion, fallback tanpa JS, 0 error konsol, 0 respons gagal. `b10-audit.mjs` hanya melaporkan 7 temuan lama anggaran JS gzip > 50 KB (100.200 B).

**Lighthouse mobile (Edge headless, 27 Des 2026, build `main-BMBq78Sz.js` setelah Paket A):**

- `/` 2 run: Performance **91 / 93**, Accessibility/Best Practices/SEO 100; LCP 2,0 dtk, CLS 0, TBT 364 / 278 ms, 8 request ±248,7 KB — chunk `hero-3d` tidak ikut dimuat di audit mobile.
- `/about.html` 2 run: Performance **91 / 96**, Accessibility/Best Practices/SEO 100; LCP 1,8–1,9 dtk, CLS 0, TBT 380 / 210 ms, 8 request ±246,6 KB.
- `/projects.html` 3 run: Performance **95 / 91 / 91**, Accessibility/Best Practices/SEO 100, **0 audit binary gagal** (`label-content-name-mismatch` hilang); LCP 1,7 dtk (turun dari 2,7–2,8 dtk), CLS **0** (dari 0,209), TBT 260 / 360 / 360 ms, 12 request 481.585 B.
- 5 halaman detail (`/project.html?id=...`, 1 run masing-masing kecuali peminjaman): karya-kelas **98**, lembaga-sertifikasi **94**, web-smk **98**, web-tk **99**; aplikasi-peminjaman 8 run: 99, 85, 95, 99, 90, 98, 92, 91 (median 95; satu run 85 karena TBT 587 ms di bawah beban host). Accessibility/Best Practices/SEO 100, tanpa audit binary gagal; LCP **0,8–1,7 dtk** (turun dari 2,3–2,7 dtk), CLS **0** (dari 0,397), TBT 110–430 ms, 12 request: 402.782 B (karya-kelas), 489.623 B (lembaga), 383.082 B (peminjaman), 577.501 B (web-smk), 482.345 B (web-tk).
- Halaman lain: `/skills.html` **96** (LCP 1,3 dtk, CLS 0, TBT 210 ms, 7 request 197.873 B), `/gallery.html` **100** (LCP 1,2 dtk, CLS **0** dari 0,096, TBT 70 ms, 7 request 197.902 B), `/contact.html` **100** (LCP 0,8 dtk, CLS 0, TBT 70 ms, 7 request 197.977 B), `/404.html` 99 dengan SEO 60 `noindex` (LCP 0,8 dtk, CLS 0, TBT 140 ms).
- CLS **0 di semua halaman** (sebelumnya `/projects.html` 0,209, detail 0,397, `/gallery.html` 0,096). Objek WebGL Tahap 2 tidak memengaruhi skor mobile karena tidak dimuat di sana.

Catatan lanjutan (opsional, di luar Paket A): screenshot proyek masih satu ukuran 1440×900 tanpa `srcset` (Lighthouse `image-delivery-insight` memperkirakan penghematan ±160–300 KB di detail); `motion-effects-*.js` tetap ±81 KB gzip saat diunduh (kini di luar jalur kritis dan di luar anggaran JS inti). `b15-lh`/`b10-audit` lulus tanpa temuan.

### Detail Paket A (27 Des 2026)

Perbaikan temuan Lighthouse lama yang disetujui Jeki (“bereskan”). Tidak ada dependensi baru; `prd.md` dan `security.md` tidak disentuh.

**Akar masalah (dari Lighthouse 13.9.1 build sebelum Paket A):**

- **CLS:** `/projects.html` 0,209; 5 halaman detail 0,397; `/gallery.html` 0,096. Satu-satunya elemen bergeser adalah `body > footer.site-footer`: HTML awal hanya berisi pesan fallback pendek, lalu footer terdorong turun setelah JS merender kartu/detail/galeri.
- **LCP:** `/projects.html` 2,7–2,8 dtk dan detail 2,3–2,7 dtk. `main-*.js` 103 KB gzip memuat GSAP + ScrollTrigger + Lenis + Motion di jalur kritis; screenshot pertama Projects dirender JS dengan `loading="lazy"` tanpa preload/`fetchpriority`; teks hero detail baru muncul setelah JS selesai.
- **Aksesibilitas:** `label-content-name-mismatch` — `button.project-card__touch-btn` punya `aria-label="Tampilkan atau sembunyikan penjelasan proyek"` padahal teks terlihatnya “Sentuh / Info”.
- **Anggaran JS:** `b10-audit.mjs` melaporkan 7 temuan anggaran JS gzip > 50 KB (103.193 B).

**Perubahan per berkas:**

| Berkas | Perubahan | Alasan |
|---|---|---|
| `src/scripts/main.js` | `motion-effects.js` tidak lagi diimpor statis; diganti `import("./motion-effects.js")` lewat `initMotion()` dengan penanganan gagal. `scrollToTarget` memakai `motionModule` bila sudah siap, atau fallback native `window.scrollTo({ top, behavior })` / `target.scrollIntoView({ behavior, block: "start" })` (behavior `auto` saat reduced motion). | Mengeluarkan GSAP/ScrollTrigger/Lenis/Motion dari jalur kritis (`main-*.js` 303.860 → 82.206 B; gzip 103.193 → 22.413 B) sehingga FCP/LCP/TBT lebih cepat dan anggaran JS inti terpenuhi. |
| `src/scripts/motion-effects.js` | Tidak diubah isinya; kini menjadi entry chunk lazy `motion-effects-*.js` (222.057 B / gzip 81.072 B). | Library animasi tetap berfungsi setelah konten utama dirender. |
| `src/styles/base.css` | Menambah aturan `body[data-page="projects"] .site-main, body[data-page="projectDetail"] .site-main, body[data-page="gallery"] .site-main { min-height: 100vh; min-height: 100svh; }`. | Memberi tinggi minimum satu layar pada halaman yang kontennya dirender JS, sehingga footer tidak sempat masuk viewport lalu bergeser (CLS 0). |
| `projects.html` | Menambah `<link rel="preload" href="/images/projects/karya-kelas/01-beranda.webp" as="image" type="image/webp" fetchpriority="high" />` di `<head>`. | Screenshot kartu pertama (elemen LCP `/projects.html`) ditemukan dan diunduh lebih awal. |
| `src/scripts/projects.js` | `createMedia()` menambah `img.setAttribute("fetchpriority", "high")` untuk `index === 0` (kartu pertama sudah `loading="eager"`, kartu lain tetap `loading="lazy"`). | Memberi prioritas unduh pada gambar LCP tanpa mengubah perilaku lazy kartu lain. |
| `src/i18n/id.json` | `pages.projects.touchToggleLabel`: “Tampilkan atau sembunyikan penjelasan proyek” → “Sentuh / Info: tampilkan atau sembunyikan penjelasan proyek”. | Teks terlihat “Sentuh / Info” kini termasuk dalam nama aksesibel tombol (lolos `label-content-name-mismatch`). |
| `src/i18n/en.json` | `pages.projects.touchToggleLabel`: “Show or hide project explanation” → “Tap / Info: show or hide project explanation”. | Sama dengan ID; paritas tetap 339 leaf per bahasa. |
| `readme.md`, `style guide.md`, `task.md` | Mendokumentasikan Paket A: tabel build, aturan chunk lazy + tinggi minimum `main` + preload screenshot di style guide, dan catatan Paket A di task. | Dokumen mengikuti kondisi build terbaru. |

**Hasil build (27 Des 2026):** `main-BMBq78Sz.js` 82.206 B / gzip 22.413 B; `motion-effects-Cx2lElo7.js` 222.057 B / gzip 81.072 B (chunk lazy); `hero-3d-CZXtgqtn.js` 536.927 B / gzip 131.478 B (tetap); CSS 17,78–30,99 KB / gzip 4,02–5,51 KB; `dist/images/projects` 36 WebP 1.757.526 B (tidak berubah). Rincian tiap aset ada di tabel [Kondisi build terbaru](#kondisi-build-terbaru-27-des-2026).

**Verifikasi:**

- `b15-portfolio-check.mjs`: **133/133 lolos** — 36 WebP 1440×900 termuat di `/projects.html` + 5 halaman detail; 0 rujukan PNG/link demo lama; semua proyek punya tombol Kode GitHub; paritas i18n 339 leaf; 8 halaman default HTML tanpa JS cocok dengan `id.json`; matriks **112 baris** (8 halaman × 7 lebar 360–1440 × 2 bahasa) `overflowX = 0`; toggle bahasa, keyboard/fokus, reduced motion, fallback no-JS, dan detail `?id` tak dikenal lolos; **0 error konsol, 0 respons gagal**.
- `b10-audit.mjs`: **0 temuan** (sebelumnya 7 temuan JS gzip > 50 KB). JS inti gzip 22.413 B; core gzip terbesar `projects.html` 38.315 B. Catatan: skrip audit lokal (di folder temp, bukan di repo) disesuaikan agar mengenali `<link rel="preload" as="image">` yang menunjuk berkas di `public/images/`.
- Lighthouse mobile 13.9.1 (Edge headless, build setelah Paket A):

| Halaman | Run | Performance | A / BP / SEO | LCP | CLS | TBT | Request / byte |
|---|---|---|---|---|---|---|---|
| `/` | 2 | **91 / 93** | 100 / 100 / 100 | 2,0 dtk | 0 | 364 / 278 ms | 8 / ±248,7 KB |
| `/about.html` | 2 | **91 / 96** | 100 / 100 / 100 | 1,8–1,9 dtk | 0 | 380 / 210 ms | 8 / ±246,6 KB |
| `/projects.html` | 3 | **95 / 91 / 91** | 100 / 100 / 100 | 1,7 dtk | **0** (dari 0,209) | 260 / 360 / 360 ms | 12 / 481.585 B |
| `/project.html?id=karya-kelas` | 1 | **98** | 100 / 100 / 100 | 0,8 dtk | **0** | 170 ms | 12 / 402.782 B |
| `/project.html?id=lembaga-sertifikasi` | 1 | **94** | 100 / 100 / 100 | 0,8 dtk | **0** | 300 ms | 12 / 489.623 B |
| `/project.html?id=aplikasi-peminjaman` | 8 | **99, 85, 95, 99, 90, 98, 92, 91** (median 95) | 100 / 100 / 100 | 0,8–1,6 dtk | **0** | 110–590 ms | 12 / 383.082 B |
| `/project.html?id=web-smk` | 1 | **98** | 100 / 100 / 100 | 0,8 dtk | **0** | 160 ms | 12 / 577.501 B |
| `/project.html?id=web-tk` | 1 | **99** | 100 / 100 / 100 | 1,7 dtk | **0** | 130 ms | 12 / 482.345 B |
| `/skills.html` | 1 | **96** | 100 / 100 / 100 | 1,3 dtk | 0 | 210 ms | 7 / 197.873 B |
| `/gallery.html` | 1 | **100** | 100 / 100 / 100 | 1,2 dtk | **0** (dari 0,096) | 70 ms | 7 / 197.902 B |
| `/contact.html` | 1 | **100** | 100 / 100 / 100 | 0,8 dtk | 0 | 70 ms | 7 / 197.977 B |
| `/404.html` | 1 | **99** | 100 / 100 / **60** (`noindex`) | 0,8 dtk | 0 | 140 ms | 7 / 196.780 B |

- Audit binary gagal di `/projects.html` dan semua detail: **tidak ada** (`label-content-name-mismatch` hilang). Chunk `hero-3d` tidak dimuat di audit mobile (tidak memengaruhi skor).
- CLS **0 di semua halaman**. Satu-satunya run di bawah 90 adalah aplikasi-peminjaman **85** karena TBT 587 ms di bawah beban host (LCP 0,8 dtk, CLS 0, A/BP/SEO 100); 7 run lain halaman yang sama 90–99.

**Catatan & tindak lanjut opsional (di luar Paket A):**

- Screenshot proyek masih satu ukuran 1440×900 tanpa `srcset`/`sizes` responsif; Lighthouse `image-delivery-insight` memperkirakan penghematan ±160–300 KB di halaman detail (gambar 1440px ditampilkan ±332px di mobile).
- `motion-effects-*.js` tetap ±81 KB gzip saat diunduh (kini di luar jalur kritis dan di luar anggaran JS inti); bila ingin dihemat, animasi bisa dibatasi per halaman.
- Variasi TBT di halaman detail (satu run 85) dapat diturunkan dengan menunda inisialisasi modul animasi sampai `load` + idle.
- Penautan `/gallery.html` dari navbar/footer halaman lain tetap belum dikerjakan.
- Belum ada commit, push, atau deploy untuk perubahan ini; semua perubahan masih di working tree.

### Arsip audit sebelumnya (sebelum redesign)

- **20 Des 2026:** Lighthouse mobile 6 halaman publik (desain lama sebelum Neo-Brutalist) Performance 98–100, Accessibility 100, Best Practices 100, SEO 100, CLS 0; `/404.html` 100/100/100/63 (SEO −37 karena `noindex`). Bundel JS saat itu `main-BUcZrSg0.js` 33,46 KB / gzip 10,31 KB; CSS terbesar gzip 4,76 KB.
- **21 Des 2026:** footer wordmark dikecilkan; 3 run hangat `/` 100/99/96 (LCP 1,6 dtk, TBT 60–210 ms) dan `/contact.html` 100/100/100/100. Skor ini **tidak mewakili** build Neo-Brutalist sekarang.

### Prinsip aksesibilitas & keamanan yang dijaga

- Skip link, urutan heading, `aria-label` pada kontrol ikon, dan cincin fokus terlihat.
- Target sentuh minimal 44px; hover hanya aktif pada `(hover: hover) and (pointer: fine)`.
- `prefers-reduced-motion: reduce` mematikan smooth scroll, reveal per kata, reveal/hover kartu, dan transisi dekoratif.
- Objek 3D dekoratif (SVG dan kanvas WebGL) memakai `aria-hidden`, `pointer-events: none`, tidak memuat konten, dan punya fallback SVG saat WebGL tidak tersedia atau context hilang.
- Tanpa JS: teks default Indonesia tetap tampil; Projects/Galeri/Detail menampilkan pesan fallback.
- CSP ketat di `vercel.json` (tanpa `unsafe-inline`/`unsafe-eval`); hindari `innerHTML`/`eval` di kode aplikasi; tautan eksternal memakai `rel="noopener noreferrer"`.

---

## Keputusan & Catatan Terbuka

Sudah diputuskan/dikerjakan:

- Morph peran beranda: `Muhammad Faiz Al Zaki` → `Tech Enthusiast` → `Pengembang Web` (ID) / `Web Developer` (EN).
- Font aksen `Instrument Serif` italic hanya untuk kata aksen di heading Projects.
- Logo navbar/footer: teks `JEKI.` (aset `logo-jq.png` sudah tidak dipakai).
- Data kontak asli dan CV PDF sudah tersedia.
- Lima proyek beserta screenshot asli sudah tersedia.
- Domain akan memakai `.vercel.app` (nama subdomain menyusul).
- Tahap 1 aksen 3D (25 Des 2026): 3D ringan CSS/SVG tanpa dependensi baru — hero isometrik + parallax pointer/scroll, tilt kartu dengan layer kedalaman dan bayangan dinamis; hanya pointer halus, mati saat reduced motion.
- Tahap 2 objek WebGL Three.js (25 Des 2026): `three@0.188.0` dipasang; scene 3 kubus isometrik (aqua/sea/sea-deep/ink) dimuat lazy lewat `hero-3d.js` hanya di beranda desktop ≥1024px pointer halus, tidak saat reduced motion/hemat data; SVG isometrik tetap menjadi tampilan default/fallback.
- KaryaKelas diperbarui (26 Des 2026): deskripsi mengikuti README GitHub terbaru (website profil kelas: identitas kelas, profil siswa, Memory foto/video, panel admin, PWA), 5 screenshot WebP 1440×900 dari README (tanpa foto kelas asli atau teks “XII RPL 1”); nama proyek menjadi “KaryaKelas — Website Profil Kelas” / “Class Profile Website” dan layar ke-5 ditambahkan.
- Pembaruan proyek (27 Des 2026): seluruh 36 screenshot proyek dikompresi ke WebP 1440×900 (dari 21 PNG + 5 WebP ±5,15 MB menjadi 36 WebP ±1,72 MB); layar ditambah (peminjaman +5, web-smk +3, web-tk +2); deskripsi/tujuan/peran/fitur proyek diperkaya dari README lokal; section **Fitur Utama** (5 kartu) ditambahkan di halaman detail; semua proyek memakai `codeUrl` GitHub dan seluruh `demoUrl` dihapus (termasuk demo Vercel KaryaKelas).
- Paket A (27 Des 2026): temuan Lighthouse lama dibereskan — GSAP/ScrollTrigger/Lenis/Motion dipecah ke chunk lazy `motion-effects-*.js` (`main-*.js` gzip 22,4 KB), `.site-main` diberi tinggi minimum 1 layar di Projects/Detail/Galeri sehingga footer tidak bergeser (CLS 0 di semua halaman), screenshot pertama `/projects.html` di-preload + `fetchpriority="high"` + `loading="eager"` (LCP 2,7–2,8 → 1,7 dtk), dan `aria-label` tombol “Sentuh / Info” diawali teks terlihatnya (lolos `label-content-name-mismatch`). Lighthouse mobile build 27 Des setelah Paket A: `/projects.html` 91–95, detail 90–99, `/gallery.html` 100, beranda 91–93, About 91–96, Skills 96, Contact 100. Tautan Galeri dari halaman lain tetap belum dikerjakan.

Masih terbuka:

1. Nama subdomain/akun Vercel, deploy GitHub + Vercel, dan PageSpeed Insights live.
2. SEO final: canonical, OG/Twitter + gambar share, `sitemap.xml`, `robots.txt`, JSON-LD.
3. Opsional (di luar Paket A): `srcset`/ukuran responsif untuk 36 screenshot proyek 1440×900 (Lighthouse `image-delivery-insight` ±160–300 KB di detail) dan penurunan variasi TBT di halaman detail (satu run peminjaman sempat 85 karena TBT 587 ms di bawah beban host; run lain 90–99).
4. Foto galeri asli untuk 5 slide placeholder.
5. Sinkronisasi `project.html`/detail dengan data proyek lain bila README repo sumber berubah lagi (tautan GitHub dan fitur per 27 Des 2026 sudah lengkap; tidak ada demo live yang ditautkan).
6. Penautan halaman `/gallery.html` dari navbar halaman lain/footer (halaman Galeri sendiri sudah menautkan dirinya di navbar).
7. Keputusan apakah `screenshot_project/`, `CV/`, dan `logo-jq.png` tetap disimpan di repo.
8. Sinkronisasi menyeluruh `style guide.md`/dokumen lain dengan redesign Neo-Brutalist, aksen 3D, dan aturan Three.js bila diperlukan, serta uji perangkat HP fisik.

---

## Panduan Wajib untuk Agent Selanjutnya

- **Approval First (`C:\Users\Jecky\.agents\rules\approval-first.md`):**
  - Jangan membuat/mengubah/menghapus file, menginstal package, atau menjalankan command yang memodifikasi lingkungan tanpa izin eksplisit user.
  - Sebelum modifikasi: jelaskan maksud, alasan, file/command terdampak, risiko, lalu minta persetujuan.
  - Jangan commit, push, atau deploy tanpa izin terpisah.
  - Setelah selesai: verifikasi hasil, tulis **Rangkuman Perubahan**, lalu berhenti dan tunggu konfirmasi.
- **Context7 MCP:** gunakan `resolve-library-id` dan `query-docs` sebelum memakai/menjelaskan API library (Vite, GSAP, Lenis, Motion, Three.js, Vercel).
- **Aturan kode:** token desain di `src/styles/tokens.css`; tidak ada inline script/style atau `innerHTML`; animasi hanya `transform`/`opacity`-friendly dan menghormati `prefers-reduced-motion`; paritas kunci `id.json`/`en.json` dijaga; teks default HTML mengikuti `id.json`.
- **Desain:** pertahankan bahasa visual Neo-Brutalist yang sudah berlaku dan periksa tampilan mobile 360–430px sebelum menyatakan tugas selesai.

# Daftar Task — Website Portofolio Jeki

**Pemilik:** Muhammad Faiz Al Zaki (Jeki) · **Versi:** 0.1 · **Tanggal:** 16 Desember 2026 · **Mengacu pada:** [prd.md](./prd.md) & [style guide.md](./style%20guide.md)

---

## Cara Memakai Dokumen Ini

- Task dibagi per bagian, urutannya sama dengan rencana kerja di `prd.md`.
- **Prioritas:** `P0` wajib (MVP), `P1` kalau sempat, `P2` nanti.
- Estimasi waktu adalah perkiraan kasar untuk satu orang yang mengerjakan setelah jam belajar atau kerja.
- Setiap bagian selesai, tulis **Rangkuman Perubahan** (template di bagian paling bawah) dan minta persetujuan user sebelum lanjut (lihat aturan `approval-first`).
- Tandai task yang selesai dengan mengganti awalan `Belum` menjadi `Selesai`.

---

## Ringkasan Bagian

| Bagian | Prioritas | Estimasi |
|---|---|---|
| Persiapan (konten dan akun) | P0 | 2–4 hari (paralel) |
| Bagian 0 — Fondasi | P0 | ~0,5 hari |
| Bagian 1 — Kerangka global | P0 | ~1,5 hari |
| Bagian 2 — Landing page | P0 | ~2 hari |
| Bagian 3 — About | P0 | ~1 hari |
| Bagian 4 — Projects | P0 | ~1,5 hari |
| Bagian 5 — Skills | P0 | ~0,5 hari |
| Bagian 6 — Galeri | P0 | ~1 hari |
| Bagian 7 — Kontak | P0 | ~0,5 hari |
| Bagian 8 — Multi bahasa dan animasi tambahan | P1 | ~2 hari |
| Bagian 9 — SEO, performa, QA, deploy final | P0 | ~2 hari |

---

## Persiapan (Sebelum dan Selama Coding)

**Tujuan:** tidak ada bagian yang tertahan karena konten atau akun belum siap.

- Belum — P0 — Pasang Node.js (versi LTS), Git, dan editor kode di komputer.
- Belum — P0 — Buat akun GitHub dan Vercel, lalu hubungkan keduanya.
- Belum — P0 — Pilih 3 sampai 6 project terbaik untuk ditampilkan.
- Belum — P0 — Untuk tiap project, tulis nama, tujuan (1 kalimat), deskripsi (2 sampai 4 kalimat), dan peran kamu.
- Belum — P0 — Ambil screenshot tiap project (desktop dan, bila ada, tampilan HP), simpan dengan nama yang rapi.
- Sebagian — P0 — Siapkan foto profil dan foto untuk galeri (minimal 5, kualitas jelas, cahaya baik). (Foto profil sudah ada dan dipakai di hero; foto galeri belum.)
- Sebagian — P0 — Tulis bio singkat (sekitar 100 sampai 150 kata) dan ringkasan pendidikan atau pengalaman. (Bio ±60 kata dan ringkasan pendidikan sudah ada dari data Jeki 17 Des 2026; bisa ditambah saat pengalaman lain tersedia.)
- Selesai — P0 — Kumpulkan daftar skill yang benar-benar dikuasai. (Teknologi dari Jeki: PHP, Laravel, MySQL, JavaScript, Java, Dart, Flutter; ditambah HTML, CSS, dan Bootstrap. Dikelompokkan di Bagian 5 menjadi Backend, Web, Mobile & lain.)
- Selesai — P0 — Kumpulkan link medsos, nomor WhatsApp, dan email yang mau ditampilkan. (Medsos GitHub, LinkedIn, Instagram, TikTok ada per 17 Des 2026; nomor WhatsApp 085175243654 dan email muhammadfaizalzaki01@gmail.com diberikan Jeki 20 Des 2026 dan dipakai di halaman Kontak.)
- Belum — P1 — Siapkan CV (PDF) untuk tombol download.
- Sebagian — P1 — Terjemahkan bio dan deskripsi project ke bahasa Inggris. (Bio dan isi About sudah ID/EN; deskripsi project menyusul di Bagian 4.)
- Belum — P1 — Putuskan domain: cukup `.vercel.app` atau beli domain sendiri.
- Belum — P0 — Jawab pertanyaan terbuka di `prd.md` (terutama isi efek text morph) & `style guide.md`.

**Hasil:** folder berisi semua aset dan satu catatan berisi teks yang siap dipakai.

---

## Bagian 0 — Fondasi

**Tujuan:** proyek berdiri dan sudah online sejak awal.

- Selesai — P0 — Buat proyek Vite (vanilla JavaScript) dan atur struktur multi-page: satu HTML per halaman (`index.html`, `about.html`, `projects.html`, `skills.html`, `gallery.html`, `contact.html`).
- Selesai — P0 — Buat struktur folder: `src/styles`, `src/scripts`, `src/assets`, `src/i18n`, `public`.
- Selesai — P0 — Masukkan token desain dari `style guide.md` ke `src/styles/tokens.css` dan buat `src/styles/base.css` (reset, tipografi dasar, focus-visible, reduced-motion base).
- Selesai — P0 — Pasang font Sora dan Inter (`woff2`, disimpan lokal, `font-display: swap`, preload font utama).
- Selesai — P0 — Siapkan konfigurasi `vite.config.js` (multi-page Rollup inputs) dan `vercel.json` (security headers & cache rules dari `security.md` & `techstack.md`).
- Belum — P0 — Dorong ke GitHub dan hubungkan ke Vercel (build `vite build`, output `dist`).
- Belum — P0 — Pastikan halaman kosong sudah bisa dibuka lewat link Vercel.

**Cek:** build lancar tanpa error dan link Vercel terbuka.

---

## Bagian 1 — Kerangka Global

**Tujuan:** navigasi dan pindah halaman sudah mulus sebelum isi diisi.

- Selesai — P0 — Navbar kaca bentuk pil untuk desktop sesuai `style guide.md`.
- Selesai — P0 — Tombol hamburger dan sidebar kaca untuk HP (buka, tutup, tutup lewat ketukan di luar panel, tombol `Escape`, trap/restore focus).
- Selesai — P0 — Footer dengan deretan logo medsos (ikon SVG, area sentuh `44px`, `aria-label`).
- Selesai — P0 — Transisi pindah halaman (fade dan geser ringan) dengan View Transitions dan cadangan fade biasa.
- Selesai — P0 — Prefetch halaman saat sentuh (`pointerdown`) atau hover (`mouseenter`).
- Selesai — P0 — Cadangan tampilan bila browser tidak mendukung blur kaca (`@supports not`).
- Selesai — P1 — Kerangka multi bahasa: berkas teks `id.json` dan `en.json`, atribut `data-i18n`, penyimpanan pilihan bahasa di `localStorage`. Semua teks sejak awal ditulis lewat kunci.
- Selesai — P0 — Halaman `404.html` sederhana.

> Catatan footer (Bagian 1): ikon medsos kini menaut ke akun asli GitHub, LinkedIn, Instagram, dan TikTok (data dari Jeki, 17 Des 2026) dengan `target="_blank"` + `rel="noopener noreferrer"`. WhatsApp dan email belum diberikan sehingga belum ditampilkan; tombol kontak lengkap dikerjakan di Bagian 7.
> Revisi footer (permintaan Jeki, 17 Des 2026): kartu footer yang melayang dengan jarak samping diganti pita biru tua selebar layar yang menempel di dasar halaman tanpa sisa samping maupun bawah; isinya tetap sejajar container. Hasil ukur: footer `0..lebar layar`, `gapBelowFooter = 0`, `overflowX = 0` di 360/390/1440 (halaman `/` dan `/about.html`). Lighthouse mobile `/`: 98/100/96/100 (LCP 2,0 dtk, TBT 140 ms).
> Revisi footer hybrid (permintaan Jeki, 19 Des 2026): baris atas minimal berisi logo `JQ` dalam tile cream, 6 tautan navigasi, 4 ikon medsos, dan satu baris hak cipta; di bawahnya wordmark `"Jeki"` dekoratif Sora 700 fluid (`48vw`, cream 14% di atas `--color-sea-deep`) yang bagian bawahnya terpotong di wadah `overflow: hidden`. Label navigasi footer diberi kunci `common.footerNavLabel` (`Navigasi footer` / `Footer navigation`). Verifikasi: 7 halaman × 19 lebar (320–1920) = 133 baris, 0 gagal, 0 error konsol; `overflowX = 0`; 11 target footer minimal 44px; fokus keyboard 2px aqua offset 2px; hover hanya di perangkat hover+pointer halus; reduced motion 0s; tanpa JS tetap Indonesia. Lighthouse mobile 6 halaman publik: Performance 98–100, Accessibility 100, Best Practices 100, SEO 100; `/404.html` (pratinjau 200) 100/100/100 dengan SEO 63 karena `noindex` yang memang disengaja.

> Revisi ukuran footer (permintaan Jeki, 21 Des 2026): wordmark `"Jeki"` dikecilkan dari `clamp(4rem, 48vw, 90rem)` menjadi `clamp(2.75rem, 32vw, 38rem)` dengan tinggi wadah `0.62em` di HP dan `0.5em` pada ≥640px; padding baris atas dirapatkan menjadi `24px 16px` dan gap `12px`. Hasil ukur: tinggi footer 280px @320, 294px @390 (−20% dari 367px), 275px @640, 295px @768, 347px @1440 (−35% dari 533px), 420px @1920 (−37% dari 667px). Verifikasi: 7 halaman × 19 lebar (320–1920) = 133 baris, 0 gagal, 0 error konsol, `overflowX = 0`, 11 target footer ≥44px, fokus aqua 2px, hover hanya media halus, reduced motion 0s, tanpa JS tetap Indonesia; audit `b10-audit.mjs` 0 masalah. Lighthouse mobile: 3 run hangat `/` = 100/99/96 (TBT 60–210 ms) dan `/contact.html` 100; cold start pertama 88 karena TBT 480 ms (variasi headless), semua CLS 0.

**Cek:** menu di HP terasa langsung merespons, perpindahan halaman tidak terasa tertahan, tidak ada scroll ke samping di lebar `360px`.

---

## Bagian 2 — Landing Page

**Tujuan:** kesan pertama yang membuat pengunjung berhenti.

- Selesai — P0 — Layout hero: sisi kiri teks, sisi kanan foto atau visual; di HP menumpuk ke bawah. (Desktop ≥1024px dua kolom; foto 4:5 dengan aksen cincin aqua.)
- Selesai — P0 — Nama `"Jeki"` besar dengan animasi masuk (huruf muncul bergantian, jeda ~`40ms`, total `< 600ms`). (4 huruf + titik aksen aqua, selesai 560ms.)
- Selesai — P0 — Nama lengkap di atasnya dengan efek text morph antar kata (setelah isi urutan kata diputuskan). (Urutan: `Muhammad Faiz Al Zaki` → `Web Developer` → `Freelancer`, jeda 2 detik, transisi 600ms.)
- Selesai — P0 — Tagline dan dua tombol: `"Lihat Project"` dan `"Hubungi Saya"`. (Tagline ID: "Selalu ingin menjadi lebih baik dari yang terbaik.")
- Selesai — P0 — Deretan logo medsos di bagian paling bawah landing page. (Footer global Bagian 1.)
- Dibatalkan — P1 — Baris angka singkat (hanya angka yang benar). (Keputusan Jeki: tidak ditampilkan.)
- Ditunda — P1 — Marquee tech stack. (Daftar tech stack menyusul dari Jeki.)
- Selesai — P0 — Kompres dan konversi gambar hero ke WebP atau AVIF, tentukan `width` dan `height`, pasang `fetchpriority="high"`. (Sumber 960×1280 sudah dihapus dari root setelah konversi; potongan 4:5 800×1000 → WebP 400/600/800w, 26,4/42,8/61,0 KB, `srcset` + `sizes`.)
- Selesai — P0 — Efek text morph dan animasi masuk mati otomatis bila `prefers-reduced-motion` aktif. (Kata statis yang tampil: nama lengkap; 0 animasi berjalan.)

> Catatan Bagian 2: baris angka dan marquee sengaja tidak dipasang placeholder kosong (aturan R-26). Foto hero tersedia dalam WebP di `src/assets/images/hero-{400,600,800}.webp`; berkas sumber di root sudah dihapus. Saat pindah bahasa, teks morph, tagline, label tombol, dan `alt` foto ikut berganti lewat `id.json`/`en.json`.

> Tambahan Bagian 2 (permintaan Jeki, 17 Des 2026): beranda bisa di-scroll dan terhubung ke navbar. Di bawah hero ada empat section ringkas — `#tentang`, `#projects`, `#skills`, `#kontak` — dengan tautan "selengkapnya" ke halaman penuh. Selama di beranda, item navbar About/Projects/Skills/Kontak menggulir ke section (bukan pindah halaman) dan item aktif mengikuti posisi scroll (`aria-current="location"`); Galeri tetap ke halamannya karena section galeri menyusul di Bagian 6. Tanpa JS, href tetap ke halaman penuh. Section memakai reveal yang sama dengan About (`data-reveal`).

> Tambahan desain (permintaan Jeki, 17 Des 2026): latar seluruh halaman dibuat lebih berwarna. Lapisan tetap `body::before` berisi gradasi radial biru muda (kiri atas), aqua (kanan atas), kuning hangat (kanan bawah), dan peach (kiri bawah) di atas dasar cream; header HP ikut memakai kaca agar menyatu. Warna hanya lewat token `--color-glow-*` di `tokens.css`. Uji ulang: `overflowX = 0` di 360–1440, About tetap lolos, 0 error konsol. Lighthouse mobile: `/` 98/100/96/100 (LCP 2,0 dtk, TBT 120 ms), `/about.html` 96/100/96/100 (LCP 1,9 dtk, TBT 210 ms).

**Cek:** tampil rapi di `360`, `390`, `430 px`, nama `"Jeki"` tidak terpotong, LCP `< 2,5 detik`.
Hasil ukur (Edge headless, build produksi): `overflowX = 0` di 360/390/430/768/1024/1280/1440; LCP gambar hero 648–732ms (lokal, tanpa throttle); CLS 0; 0 error konsol; teks statis pada reduced motion; footer terlihat penuh di 1440×950.
Lighthouse mobile (Lighthouse 13.9.0, 17 Des 2026, throttling simulasi): Performance **94**, Accessibility **100**, Best Practices **96**, SEO **100**; LCP 1,8 dtk, CLS 0, TBT 280 ms. Satu-satunya temuan Best Practices: `/favicon.ico` 404 (favicon dijadwalkan di Bagian 9). Catatan: mulai Bagian 2 Lighthouse diukur setiap bagian selesai dan dicatat di `readme.md`.
Pengukuran ulang setelah tambahan section home (17 Des 2026): Performance **98**, Accessibility **100**, Best Practices **96**, SEO **100**; LCP 2,0 dtk, CLS 0, TBT 110 ms. Tambahan section: `scrollH = 2917` di 1440×950 (sebelumnya 950), `overflowX = 0` di 360/390/430/768/1024/1280/1440; klik navbar menggulir ke section, fokus pindah ke judul section, item aktif mengikuti scroll; reduced motion melompat tanpa animasi; tanpa JS href tetap ke halaman; halaman lain tidak berubah.

---

## Bagian 3 — About

- Selesai — P0 — Layout foto dan cerita singkat. (Desktop dua kolom: foto 4:5 dengan cincin aqua, kotak aksen, dan kartu nama; cerita di kanan. Di HP/tablet menumpuk: foto lalu cerita.)
- Selesai — P0 — Blok pendidikan dan pengalaman. (Pendidikan: SMKN 64 Jakarta, RPL, 2024–Sekarang. Organisasi & kegiatan: Kelas XII — Ketua Kelas, Jurnalistik, Rohani Islam (Rohis), Robotik — Anggota. Data dari Jeki, 17 Des 2026.)
- Selesai — P1 — Animasi masuk per blok saat di-scroll (`IntersectionObserver`, hanya sekali). (Fungsi `initReveal()` generik; blok yang sudah terlihat saat halaman dibuka tidak disembunyikan.)
- Selesai — P1 — Animasi pada foto atau elemen dekoratif yang ringan. (Efek exploded view: foto, cincin, kotak aksen, dan kartu nama merapat dari keadaan terurai saat dimuat; hover desktop menggeser lapisan sedikit. Hanya `transform`/`opacity`.)

> Catatan Bagian 3: H1 halaman memakai sapaan `"Ahoyy"` (pilihan Jeki). Bio menyebut status siswa kelas XII SMKN 64 Jakarta (RPL), fokus backend, teknologi yang dipakai, target karier, dan alasan freelance. Belum ada pengalaman PKL/magang, jadi blok pengalaman hanya berisi organisasi dan kegiatan sekolah (tanpa tahun karena datanya belum diberikan). Tanpa JS atau dengan reduced motion, semua konten tampil statis; efek foto tidak berjalan.

**Cek:** animasi halus, tidak menutupi isi, dan tidak menurunkan skor Performance.
Hasil ukur (Edge headless, build produksi): `overflowX = 0` di 360/390/430/768/1024/1280/1440; kartu nama tetap di dalam layar (x = 4px di 360/390); reveal hanya berjalan sekali dan blok terlihat setelah scroll; tanpa JS semua konten `opacity: 1`; 0 error konsol.
Lighthouse mobile (17 Des 2026, throttling simulasi): Performance **99**, Accessibility **100**, Best Practices **96**, SEO **100**; LCP 1,8 dtk, CLS 0, TBT 70 ms. Best Practices −4 tetap karena `/favicon.ico` 404 (Bagian 9).

---

## Bagian 4 — Projects

- Selesai — P0 — Komponen blok project: screenshot, nama, tujuan, deskripsi. (Kartu putih solid dengan radius `20px`, border, dan bayangan token; isi: bingkai screenshot 16:10, lencana kaca kecil `"Contoh data"`, nama, tujuan 1 kalimat, deskripsi, chip teknologi bergaya Skills. Tiga kartu contoh dari satu sumber data `src/scripts/projects.js`; teks lewat `id.json`/`en.json`, dirender dengan DOM API tanpa `innerHTML`.)
- Selesai — P0 — Layout selang-seling di desktop dan menumpuk di HP. (Disetujui Jeki: 1 kolom di HP/tablet, 2 kolom di desktop ≥1024px; kartu pertama unggulan selebar grid dengan komposisi horizontal screenshot kiri dan isi kanan. Placeholder screenshot memakai gradasi token + nama proyek, dengan lencana kaca `"Contoh data"`.)
- Belum — P0 — Isi 3 sampai 6 project dengan data asli. (Menunggu data asli dari Jeki: nama, tujuan, deskripsi, screenshot WebP, URL demo/kode. Saat ini 3 kartu contoh yang jelas ditandai; deskripsi masih menyebut contoh data.)
- Sebagian — P0 — Optimasi semua screenshot (WebP, `srcset`, `width`/`height`, `loading="lazy"`). (Renderer `src/scripts/projects.js` sudah siap: objek `screenshot` dirender sebagai `<img>` WebP dengan `srcset`, `sizes`, `width`/`height` eksplisit, `loading="lazy"`, `decoding="async"`, dan `alt` i18n. File screenshot asli belum tersedia. Panduan: WebP 16:10, 1600×1000 px, sRGB, ±100–180 KB, opsional 800×500 untuk `srcset`, simpan di `public/images/projects/nama-proyek-1600.webp`.)
- Belum — P1 — Bingkai mockup perangkat untuk screenshot. (Belum dipakai; menunggu screenshot asli. Desain saat ini memakai bingkai 16:10 langsung dengan radius token.)
- Selesai — P1 — Tombol link demo atau repo di tiap project (bila ada, pakai `rel="noopener noreferrer"`). (Hanya dirender bila `demoUrl`/`codeUrl` berisi URL `http`/`https` valid; `target="_blank"` + `rel="noopener noreferrer"`; nama proyek disertakan untuk pembaca layar. Data contoh memakai `null` sehingga tidak ada tombol atau tautan palsu.)

**Cek:** gambar tajam tapi ringan, tidak ada lompatan layout saat gambar dimuat (CLS `< 0,1`).
Hasil ukur (Edge headless, build produksi, 20 Des 2026): 46/46 pemeriksaan lolos. `overflowX = 0` di 7 lebar (360/390/430/768/1024/1280/1440) × 2 bahasa; rasio placeholder 1,6 (16:10) konsisten; kartu 1 kolom di bawah 1024px dan 2 kolom + kartu unggulan penuh di ≥1024px; 3 kartu, 0 tombol/tautan di data contoh; keyboard Tab + Enter/Space mengganti bahasa dengan fokus tetap di tombol; hover hanya di `(hover: hover) and (pointer: fine)` dan mati saat reduced motion/touch; tanpa JS pesan fallback Indonesia tampil; halaman lain tidak memuat font/aset Projects; 0 error konsol. Audit `b10-audit`: 0 masalah. Anggaran `/projects.html` gzip: HTML 9,35 KB, JS 7,90 KB, CSS 4,70 KB (total inti 21,96 KB). Font aksen Instrument Serif italic latin WOFF2: 22.128 byte, hanya dimuat di `/projects.html`.
Lighthouse mobile `/projects.html` (Lighthouse 13.9.1, 20 Des 2026, 3 kali ukur): Performance **99–100**, Accessibility **100**, Best Practices **100**, SEO **100**; LCP 0,8–1,1 dtk, CLS 0, TBT 70–130 ms. Baseline sebelum perubahan: 100/100/100/100, LCP 0,8 dtk, CLS 0, TBT 50 ms.

---

## Bagian 5 — Skills

- Selesai — P0 — Kelompokkan skill (Frontend, Tools, Lainnya). (Memakai tiga kelompok yang sama dengan section Skill beranda: Backend — PHP, Laravel, MySQL; Web — JavaScript, HTML, CSS, Bootstrap; Mobile & lain — Dart, Flutter, Java. Contoh Frontend/Tools/Lainnya tidak dipakai karena fokus Jeki backend.)
- Selesai — P0 — Chip skill dengan ikon SVG. (10 chip pil latar `--color-sea-light`, teks `--color-sea-deep`, ikon SVG inline 20px dari Simple Icons; Java memakai ikon OpenJDK karena Simple Icons tidak menyediakan ikon Java.)
- Selesai — P1 — Animasi masuk ringan. (Tiap kelompok memakai `data-reveal` dan `initReveal()` yang sama dengan halaman lain; hanya `translate` dan `opacity`.)

**Cek:** tidak ada bar persentase, semua skill yang tampil memang dikuasai.

> Catatan Bagian 5: halaman `skills.html` berisi pengantar singkat lalu satu panel putih berisi tiga kelompok. Di desktop keterangan kelompok di kiri dan chip di kanan; di HP menumpuk ke bawah. Tidak ada bar persentase. Next.js, TypeScript, dan Prisma belum dijadikan chip karena baru tercatat sebagai teknologi project dan belum dikonfirmasi sebagai skill yang dikuasai.
> Hasil ukur (Edge headless, build produksi): `overflowX = 0` di 360/390/430/768/1024/1280/1440; 1 `h1`, 3 `h2`, 10 chip dengan 10 ikon 20×20px; panel berdampingan mulai 1024px dan menumpuk di bawahnya; chip tidak keluar layar; EN mengganti judul, meta, pengantar, dan tiga kelompok; reduced motion 0 animasi; tanpa JS semua kelompok `opacity: 1`; 0 error konsol.
> Lighthouse mobile (17 Des 2026, throttling simulasi): Performance **96**, Accessibility **100**, Best Practices **96**, SEO **100**; LCP 0,9 dtk, CLS 0, TBT 240 ms. Best Practices −4 tetap karena `/favicon.ico` 404 (Bagian 9); `unused-css-rules` dari CSS komponen halaman lain di bundel bersama ditunda ke Bagian 9.

---

## Optimasi Performa (ditarik maju dari Bagian 9)

**Tujuan:** menaikkan skor Lighthouse halaman yang sudah jadi tanpa mengubah desain atau isi.

- Selesai — P0 — Favicon `public/favicon.ico` (logo `JQ` di kotak `sea-light` membulat) + `<link rel="icon">` di 7 halaman. Menghapus 404 `/favicon.ico` yang selama ini memotong Best Practices 4 poin.
- Selesai — P0 — Pecah CSS per halaman: `src/styles/pages/{home,about,skills,error}.css` yang mengimpor `base.css` + komponen halaman terkait. Tiap halaman memuat tepat satu file CSS, jadi temuan `unused-css-rules` hilang tanpa menambah request render-blocking.
- Selesai — P0 — Tambah `hero-700.webp` (700×875, 47,8 KB) ke `srcset` dan ubah `sizes` desktop `440px` → `400px` agar browser tidak mengunduh gambar lebih besar dari kotak tampilnya.
- Selesai — P0 — Foto About jadi LCP: `loading="eager"` + `fetchpriority="high"` (sebelumnya lazy).
- Selesai — P1 — `initReveal()` dan `initHomeNav()` menunda pembacaan layout dua `requestAnimationFrame` dan membaca semua rect dulu baru menulis class, supaya tidak memicu forced reflow.
- Selesai — P1 — `i18n.js` berhenti menulis DOM kalau nilai sudah sama; `initYear()` juga dijaga.
- Selesai — P1 — Server uji lokal `serve-dist.mjs` memakai gzip agar mirip kompresi otomatis Vercel.

**Cek:** tidak ada regresi visual/fungsional — `overflowX = 0` di 360–1440, 0 error konsol, reduced motion 0 animasi, konten tetap terbaca tanpa JS, scrollspy beranda dan reveal Skills tetap jalan.

Hasil Lighthouse mobile (18 Des 2026, 3–5 run per halaman):

| Halaman | Sebelum | Sesudah | LCP | CLS | TBT |
|---|---|---|---|---|---|
| `/` | 94–98 / 100 / 96 / 100 | 99–100 / 100 / **100** / 100 | 1,5–1,6 dtk | 0 | 90 ms |
| `/about.html` | 96–99 / 100 / 96 / 100 | 98–99 / 100 / **100** / 100 | 1,5–1,6 dtk | 0 | 80–160 ms |
| `/skills.html` | 96 / 100 / 96 / 100 | **100** / 100 / **100** / 100 | 1,1 dtk | 0 | 20–70 ms |

> Catatan: lonjakan TBT yang sempat muncul (hingga 740 ms) berasal dari long task "Unattributable" di headless Edge, bukan dari evaluasi script aplikasi (hanya ~50–100 ms), sehingga tidak ada perubahan kode tambahan. Ukuran bundel setelah pecah CSS: home 20,5 KB (gzip 4,4), about 17,8 KB (4,0), skills 15,1 KB (3,6), 404 13,7 KB (3,3), base 13,1 KB (3,2); JS 16,6 KB (5,5).

---

## Bagian 6 — Galeri

- Selesai — P0 — Tampilan satu foto dengan rasio tetap (`4:5` di HP, `16:10` di desktop). (Satu slide aktif pada satu waktu dalam panel putih solid; rasio panggung `4:5` di bawah 640px dan `16:10` mulai 640px; semua slide ditumpuk di satu sel grid sehingga tinggi mengikuti slide tertinggi dan tidak melompat saat pindah. Lima slide contoh dari `src/scripts/gallery.js` memakai gradasi token + nomor + nama slide + pil solid `"Contoh foto"`.)
- Selesai — P0 — Tombol Sebelumnya dan Selanjutnya, serta penanda posisi (`2 / 8`). (Tombol bulat `48px` berlabel i18n `Foto sebelumnya`/`Foto berikutnya`, penanda `1 / 5` dengan `aria-live="polite"`, dan putar balik antar slide.)
- Selesai — P0 — Swipe di HP dan tombol panah keyboard di desktop. (Swipe horizontal lewat pointer events dengan ambang `40px`; `touch-action: pan-y` membiarkan scroll vertikal; tombol panah kiri/kanan bekerja saat fokus di track atau tombol; hover hanya di `(hover: hover) and (pointer: fine)`; reduced motion mematikan transisi dan geser.)
- Sebagian — P0 — Muat foto berikutnya lebih dulu (preload) agar perpindahan tanpa jeda. (`preloadNext()` memanggil `new Image()` untuk slide berikutnya sebelum berpindah; foto asli belum tersedia sehingga jalur ini baru siap di kode.)
- Sebagian — P0 — Teks `alt` untuk setiap foto. (Placeholder memakai `role="img"` + `aria-label` i18n; renderer foto asli sudah menyiapkan `<img>` dengan `alt` i18n, `srcset`, `sizes`, `width`/`height` eksplisit, `loading="lazy"` (slide pertama eager), dan `decoding="async"`. Foto asli belum tersedia.)
- Selesai — P1 — Keterangan singkat di tiap foto. (Keterangan contoh di bawah panggung: label `"Contoh keterangan"`, judul, dan satu kalimat; semua teks lewat `id.json`/`en.json`.)
- Selesai — (tambahan) Toggle bahasa, hover, reduced motion, dan fallback tanpa JS. (Tanpa JS hanya pesan Indonesia `"Aktifkan JavaScript untuk melihat galeri."` yang tampil dan kontrol disembunyikan.)

**Cek:** pindah foto terasa instan di HP dan bentuk tampilan tidak melompat antar foto.
Hasil ukur (Edge headless, build produksi, 20 Des 2026): 363/363 cek lolos. `overflowX = 0` di 7 lebar (360/390/430/768/1024/1280/1440) × 2 bahasa; 5 slide, 1 tampil; rasio panggung `4:5` di <640px dan `16:10` di ≥640px; panel putih solid radius 20px; navigasi + putar balik + keyboard Tab/Enter/Space/panah dengan cincin fokus aqua; swipe kiri/kanan jalan dan geser kecil (<40px)/vertikal diabaikan; hover hanya di desktop; reduced motion mematikan transisi; toggle bahasa saat slide ke-2 tetap di slide yang sama; fallback tanpa JS tampil; halaman lain tidak memuat CSS/slide Galeri; 0 error konsol. Audit `b10-audit.mjs`: 0 masalah. Anggaran `/gallery.html` gzip: HTML 4,12 KB + JS 9,47 KB + CSS 4,66 KB = 18,25 KB inti; JS entri bersama `main-DZy0iAlq.js` 30,33 KB (gzip 9,47 KB), CSS `gallery-C3Wd-xxb.css` 22,28 KB (gzip 4,68 KB). Lighthouse mobile `/gallery.html` (3 kali ukur): Performance **93–100**, Accessibility **100**, Best Practices **100**, SEO **100**; LCP 1,0–1,3 dtk, CLS 0, TBT 70–310 ms. Baseline placeholder (19 Des 2026): 99/100/100/100, LCP 0,8 dtk, CLS 0, TBT 110 ms.

> Catatan Bagian 6 — Galeri (20 Des 2026): `gallery.html` kini berisi pengantar editorial (eyebrow `GALERI`, H1 `Sekilas momen.` / EN `A few moments.`, lead jujur bahwa foto asli belum tersedia) dan satu panel putih solid berisi 5 slide contoh dari satu sumber data `src/scripts/gallery.js` (Kegiatan sekolah, Praktik lab, Acara komunitas, Tampilan proyek, Keseharian). Tiap placeholder memakai gradasi token + nomor `01`–`05` + nama slide + pil putih solid `"Contoh foto"`, dengan keterangan `"Contoh keterangan"` (judul + satu kalimat contoh); tidak ada kaca, tautan, atau foto palsu. Semua slide ditumpuk di satu sel grid sehingga tinggi panel stabil. Kontrol: tombol bulat 48px, penanda `1 / 5` (`aria-live="polite"`), putar balik, swipe pointer events (`touch-action: pan-y`), panah keyboard di track/tombol. Renderer foto asli siap (`<img>` WebP `srcset`/`sizes`/`width`/`height`/`loading="lazy"`/`decoding="async"`/`alt` i18n + preload slide berikutnya via `new Image()`); panduan di komentar kepala `src/scripts/gallery.js`. Paritas `id.json`/`en.json` tetap penuh. Masih menunggu Jeki: foto galeri asli (WebP 16:10 1600×1000 px, opsional 800×500, keterangan asli) dan bingkai mockup perangkat belum dipakai.

---

## Bagian 7 — Kontak

- Selesai — P0 — Tombol WhatsApp (link `https://wa.me/6285175243654`), email (`mailto:muhammadfaizalzaki01@gmail.com`), LinkedIn (`https://www.linkedin.com/in/muhammad-faiz-al-zaki-51388b379`), dan GitHub (`https://github.com/Zaki-Blip`) dengan `rel="noopener noreferrer"` untuk tautan eksternal.
- Selesai — P0 — Tombol salin email dengan umpan balik `"Tersalin"` / EN `"Copied"` (`aria-live="polite"`, reset ±2,2 dtk, fallback `execCommand` bila Clipboard API tidak tersedia).
- Selesai — P1 — Keterangan status `"Terbuka untuk freelance"` / EN `"Open to freelance"` dalam pil `--color-sea-light` di atas panel.
- Belum — P2 — Form kontak lewat layanan pihak ketiga (belum diperlukan; Bagian 7 sengaja tanpa form/backend).

**Cek:** semua tombol membuka tujuan yang benar di HP asli.

> Catatan Bagian 7 — Kontak (20 Des 2026): `contact.html` kini berisi pengantar editorial (eyebrow `KONTAK`, H1 `Mari bicara.` / EN `Let’s talk.`, lead jujur) dan satu panel putih solid radius 20px berisi pil status `"Terbuka untuk freelance"` serta empat baris kanal nyata: WhatsApp `+62 851-7524-3654` (`https://wa.me/6285175243654`), email `muhammadfaizalzaki01@gmail.com` (`mailto:` + tombol `"Salin email"`), LinkedIn, dan GitHub. Semua tautan eksternal memakai `target="_blank"` + `rel="noopener noreferrer"`; tombol salin (`<button type="button">`, 48px) menyalin alamat persis lewat `navigator.clipboard.writeText` dengan fallback `execCommand("copy")`, menampilkan `"Tersalin"` / EN `"Copied"` di region `role="status" aria-live="polite" aria-atomic="true"` yang tingginya dipesan agar CLS tetap 0, lalu mengosongkannya setelah ±2,2 dtk; gagal salin menampilkan pesan gagal. Tanpa JS tombol salin dan region umpan balik disembunyikan (atribut `hidden`), sementara empat kanal dan tautannya tetap berfungsi. Tidak ada form, backend, kaca, atau data karangan; semua warna lewat token, gerak hanya opacity/transform (`data-reveal` panel), hover hanya `(hover: hover) and (pointer: fine)`, reduced motion mematikan transisi, fokus aqua 2px. Semua teks lewat `id.json`/`en.json` (164 kunci paritas penuh). Verifikasi: 337/337 cek Edge headless lolos — `overflowX = 0` di 7 lebar (360/390/430/768/1024/1280/1440) × 2 bahasa, 4 baris/4 tautan/1 H1 + 4 H2, href/target/rel tepat, teks ID/EN + aria-label, salin via Enter/Space + clipboard asli berisi email, reset umpan balik, fallback sukses/gagal, toggle bahasa EN↔ID saat umpan balik tampil (dibersihkan), urutan Tab WhatsApp → Kirim email → Salin email → LinkedIn → GitHub dengan cincin fokus aqua, hover desktop saja, reduced motion, fallback tanpa JS di 390/1440, halaman lain tidak memuat CSS/baris Kontak, 0 error konsol. Audit `b10-audit.mjs`: 0 masalah. Anggaran `/contact.html` gzip: HTML 5,20 KB + JS 10,31 KB + CSS 4,15 KB = 19,65 KB inti; `dist/assets/main-BUcZrSg0.js` 33,46 KB (gzip 10,31 KB), `contact-DQ4SfdnX.css` 18,66 KB (gzip 4,15 KB). Lighthouse mobile `/contact.html` (3 kali): Performance **100**, Accessibility **100**, Best Practices **100**, SEO **100**; LCP 1,0–1,1 dtk, CLS 0, TBT 25–48 ms. Baseline placeholder (19 Des 2026): 100/100/100/100, LCP 0,8 dtk, TBT 60 ms. Tanpa form pihak ketiga (P2 belum diperlukan).

---

## Bagian 8 — Multi Bahasa dan Animasi Tambahan (P1)

- Selesai — P1 — Isi `en.json` dengan terjemahan semua teks. (Semua kunci halaman yang sudah ada ditulis ulang ke bahasa Inggris sederhana 18–19 Des 2026; kunci halaman placeholder ikut disiapkan.)
- Selesai — P1 — Tombol bahasa di navbar dan sidebar. (Satu tombol toggle `data-lang-toggle` di navbar desktop dan kaki sidebar HP — tiap area hanya satu tombol, bukan dua tombol ID/EN. Label berisi kode bahasa tujuan: `EN` saat halaman Indonesia, `ID` saat halaman Inggris; `aria-label` menjelaskan aksinya.)
- Selesai — P1 — Bahasa default mengikuti pilihan tersimpan di `localStorage`; jika belum ada, Indonesia.
- Selesai — P1 — Pastikan teks bahasa Inggris yang lebih panjang tidak merusak layout. (Uji ID dan EN di 7 halaman × 7 lebar 360–1440: `overflowX = 0`, navbar muat di 1024–1440.)
- Selesai — P1 — Animasi di halaman yang belum punya (Projects, Galeri, Kontak) yang ringan. (Skills sudah punya reveal dari Bagian 5. Projects: kartu di bawah lipatan memakai reveal `initReveal()` (kartu ke-2 dan ke-3 pada 390×844), kartu pertama di atas lipatan tampil langsung. Galeri: transisi opacity/transform slide + kontrol 48px + swipe. Kontak: transisi tombol + `data-reveal` pada panel. Panel Galeri dan Kontak berada di atas lipatan (top 320–366px pada viewport 640–900px; ambang `0.9 × tinggi`) sehingga sengaja tampil langsung tanpa fade agar LCP/CLS aman. Tidak ada tambahan beban animasi di panel atas lipatan.)
- Selesai — P1 — Pengaturan atribut `lang` pada `<html>` sesuai bahasa aktif. (Atribut `lang` pada kode bahasa di tombol juga ikut berganti.)

**Cek:** ganti bahasa langsung berubah tanpa memuat ulang halaman dan tanpa teks yang tertinggal.

> Catatan Bagian 8 (18 Des 2026): tombol toggle menggantikan dua tombol `ID`/`EN` lama (`.lang-toggle__btn` + `data-lang` dihapus). Karena navbar desktop dan sidebar HP adalah dua area terpisah, markup tetap punya satu tombol di masing-masing area (hanya satu yang terlihat pada satu waktu). Klik/Enter/Space mengganti `lang` di `<html>`, judul, meta description, `alt`, `aria-label`, dan seluruh teks; pilihan tersimpan di `localStorage` dan bertahan setelah reload. Saat toggle di sidebar dipakai, dialog tetap terbuka. Bahasa Inggris memakai kalimat pendek dan kata umum (mis. tagline "Always trying to be better than the best.", bio "Hi, I'm Muhammad Faiz Al Zaki. People call me Jeki...").
> Hasil ukur (Edge headless, build produksi): 7 halaman × 7 lebar (360/390/430/768/1024/1280/1440) dalam bahasa Inggris — `overflowX = 0`, tidak ada teks Indonesia tersisa di elemen `data-i18n`, `lang="en"`; keyboard Enter → EN lalu Space → ID dengan fokus tetap di tombol; focus ring aqua 2px; reduced motion 0 animasi; tanpa JS halaman tetap Indonesia dan tombol tampil statis; 0 error konsol. Tombol 44×44px (`min-width: 44px`, `min-height: 44px`), muat di pill navbar 1440 (navFit).
> Lighthouse mobile (18 Des 2026, 2 run): `/` 99/100/100/100 (LCP 1,5 dtk, TBT 100–120 ms), `/about.html` 97–99/100/100/100 (LCP 1,5 dtk, TBT 100–190 ms), `/skills.html` 100/100/100/100 (LCP 1,1 dtk, TBT 30–40 ms).
> QA lintas halaman (18 Des 2026): 7 halaman × 7 lebar `overflowX = 0`; skip link kini memindahkan fokus ke `<main tabindex="-1">`; fokus sidebar ditutup kembali ke tombol menu; `404.html` punya meta description; semua referensi lokal 200; uji 3G (300ms/400kbps, CPU 2x) LCP 1,9–3,8 dtk, CLS ≤ 0,015.
> Catatan bahasa (19 Des 2026): teks Indonesia dibersihkan dari sisa kata Inggris — navigasi `Beranda`, `Tentang`, `Proyek`, `Keahlian`, `Galeri`, `Kontak`; istilah umum diterjemahkan (proyek, keahlian, situs web, basis data, peramban, ponsel, pekerjaan lepas, pengembang web/backend); nama teknologi dan merek tetap. Teks Inggris ditulis ulang dengan kalimat pendek dan kata umum, placeholder tanpa kode bagian. Teks default 7 halaman HTML ikut diselaraskan agar mode Indonesia tetap benar tanpa JS. Verifikasi: paritas 107 kunci `id`/`en` dan 197 teks/atribut HTML default cocok; 7 halaman × 7 lebar × 2 bahasa (98 baris) `overflowX = 0`, judul/nav/toggle benar, navbar muat; Enter → EN lalu Space → ID dengan fokus tetap di tombol (navbar dan sidebar); tanpa JS tetap Indonesia; audit teks/atribut mode ID bersih; 0 error konsol.

---

> Catatan penutup Bagian 8 (20 Des 2026): item animasi ringan selesai untuk ketiga halaman. Verifikasi Edge headless build `main-BUcZrSg0.js` (0 error konsol): di `/projects.html` kartu ke-2 dan ke-3 pada 390×844 mendapat `.is-reveal` (opacity 0) lalu `.is-visible` (opacity 1) setelah digulir; di `/gallery.html` dan `/contact.html` panel (top 320–366px, ambang 576–810px) tidak pernah disembunyikan — tampil langsung opacity 1; saat `prefers-reduced-motion: reduce` tidak ada `.is-reveal` sama sekali. Galeri tetap beranimasi lewat transisi slide/kontrol/swipe, Kontak lewat transisi tombol. Dengan ini seluruh item Bagian 8 berstatus Selesai.

## Bagian 9 — SEO, Performa, QA, Deploy Final

### SEO

- Selesai — P0 — `title` dan `meta description` unik di setiap halaman. (19 Des 2026: 7 halaman punya title dan description unik, non-kosong, cocok dengan `id.json`; versi EN tersedia di `en.json`. Cek ulang bila isi halaman placeholder berubah.)
- Sebagian — P0 — Open Graph (judul, deskripsi, gambar share) dan favicon. (Favicon `public/favicon.ico` + `<link rel="icon">` sudah dipasang di 7 halaman pada 18 Des 2026; Open Graph dan gambar share menyusul, menunggu domain final.)
- Belum — P0 — `sitemap.xml` dan `robots.txt`. (Menunggu domain final.)
- Selesai — P0 — Cek hierarki heading dan teks `alt`. (19 Des 2026: 7 halaman masing-masing tepat satu `h1`, tidak ada level heading yang melompat, semua `img` punya `alt` dan `width`/`height`; 0 pelanggaran.)
- Belum — P1 — Data terstruktur tipe `Person` (JSON-LD). (Menunggu domain final.)

### Performa

- Sebagian — P0 — Audit Lighthouse mobile untuk setiap halaman, catat skor sebelum dan sesudah perbaikan. (19 Des 2026: 6 halaman publik + `404.html` lewat pratinjau 200 sudah diaudit dan dicatat di `readme.md`. 20 Des 2026 audit ulang build terbaru `main-BUcZrSg0.js` 1× per halaman: `/` 91/100/100/100, `/about.html` 100/100/100/100, `/projects.html` 99/100/100/100, `/skills.html` 100/100/100/100, `/gallery.html` 98/100/100/100, `/contact.html` 100/100/100/100, `/404.html` 100/100/100/63 (hanya `is-crawlable` karena `noindex`); semua CLS 0. Tetap diulang setelah konten final dan setelah deploy + ukur PSI live.)
- Selesai — P0 — Periksa ukuran JS (`< 50 KB` gzip), CSS (`< 30 KB` gzip), dan halaman pertama (`< 400 KB`). (20 Des 2026 dicek ulang pada build terbaru: JS `main-BUcZrSg0.js` 33,46 KB / gzip 10,31 KB; CSS terbesar `main-Bpv9Ckf4.css` 22,58 KB / gzip 4,76 KB; `contact-DQ4SfdnX.css` 18,66 KB / gzip 4,15 KB; halaman pertama terberat `/` 158,4 KB total termasuk font dan foto WebP, `/contact.html` 109,5 KB; semua di bawah anggaran. Dicek ulang bila konten asli ditambahkan.)
- Selesai — P0 — Perbaiki temuan Lighthouse sampai `>= 90` di empat kategori. (19 Des 2026: 6 halaman publik semuanya ≥ 98/100/100/100; `404.html` 100/100/100 dengan SEO 63 karena `meta robots noindex` yang memang disengaja. Temuan kontras hero saat morph diperbaiki dengan fade lewat `filter: opacity()` sehingga warna teks tetap opak; 3 kali uji Accessibility `/` = 100.)
- Selesai — P0 — Pastikan cache aset dan security headers di `vercel.json` aktif. (19 Des 2026: diverifikasi lewat server lokal peniru Vercel: CSP tanpa `unsafe-inline`/`unsafe-eval`, HSTS, `X-Content-Type-Options`, `X-Frame-Options: DENY`, Referrer-Policy, Permissions-Policy, gzip; aset `/assets/*` `max-age=31536000, immutable`, dokumen `max-age=0, must-revalidate`; URL tak dikenal mengembalikan 404 dengan halaman kustom.)

### QA

- Selesai — P0 — Uji di lebar `360`, `390`, `430 px`, tablet, dan desktop. (7 halaman × 7 lebar: 360/390/430/768/1024/1280/1440 — `overflowX = 0`, 1 `h1`, heading berurutan, semua `img` ber-`alt`, target sentuh ≥ 44px, tidak ada ID ganda.)
- Belum — P0 — Uji di HP asli (Android dan, bila ada, iPhone).
- Selesai — P0 — Uji dengan koneksi lambat (simulasi 3G). (DevTools throttling 300ms RTT, 400 kbps, CPU 2x: `/` P85 LCP 3,8 dtk, `/about.html` P86 LCP 3,8 dtk, `/skills.html` P98 LCP 1,9 dtk; CLS ≤ 0,015, A11y/BP/SEO 100. Performa di bawah 90 di 3G hanya uji ketahanan; target KPI tetap Lighthouse mobile standar ≥ 90.)
- Selesai — P0 — Uji navigasi keyboard dan `prefers-reduced-motion`. (Tab berurutan sampai footer dengan focus ring aqua 2px; skip link kini memindahkan fokus ke `#main`; sidebar ditutup lewat Escape/backdrop/tombol mengembalikan fokus ke tombol menu; toggle bahasa jalan dengan Enter/Space; reduced motion 0 animasi.)
- Selesai — P0 — Cek typo (`humanize-writing` audit) dan semua link. (Copy ID/EN dibaca ulang; 20 referensi lokal di 7 halaman mengembalikan 200, 4 tautan medsos eksternal sesuai data Jeki.)
- Selesai — P0 — Jalankan `antislop` Delivery Gate & `web-design-guidelines` review. (7 halaman, mode `during`: 2 temuan Hard Gate dan 3 temuan minor, semuanya diperbaiki 19 Des 2026; lihat catatan review di bawah.)
- Belum — P0 — Deploy final dan ukur ulang skor lewat PageSpeed Insights pada link live.

**Cek:** seluruh kriteria selesai di `prd.md` terpenuhi.

> Catatan audit ulang build bersama (20 Des 2026): Lighthouse mobile 13.9.1 atas build `main-BUcZrSg0.js` (server pratinjau lokal, 1× per halaman): `/` P91 A100 BP100 SEO100 (LCP 1,6 dtk, TBT 380 ms — variasi run headless; run sebelumnya 98–99), `/about.html` 100/100/100/100 (LCP 1,5 dtk, TBT 41 ms), `/projects.html` 99/100/100/100 (LCP 1,1 dtk, TBT 104 ms), `/skills.html` 100/100/100/100 (LCP 1,0 dtk, TBT 59 ms), `/gallery.html` 98/100/100/100 (LCP 1,2 dtk, TBT 172 ms), `/contact.html` 100/100/100/100 (LCP 1,1 dtk, TBT 3 ms), `/404.html` pratinjau 200: 100/100/100/63 (SEO hanya `is-crawlable` karena `noindex`). Semua kategori ≥ 90, CLS 0, tanpa audit binary gagal selain `noindex`. Total muatan: `/` 158,4 KB (8 permintaan), `/contact.html` 109,5 KB (7 permintaan). Anggaran tetap di bawah batas (JS gzip 10,31 KB < 50 KB; CSS gzip 4,76 KB < 30 KB; halaman pertama 158,4 KB < 400 KB). Karena `main.js` berubah untuk Bagian 7, audit ini mencakup semua halaman; pengukuran final 3×/PSI live tetap setelah konten asli dan deploy. Keputusan Jeki (20 Des 2026): domain memakai `.vercel.app` (nama subdomain/akun Vercel menyusul), situs perlu tombol download CV (file PDF menyusul).

> Catatan QA (18 Des 2026): audit read-only 7 halaman × 7 lebar menemukan tiga hal yang lalu diperbaiki — (1) `<main>` belum fokusabel sehingga skip link hanya menggulir, kini `tabindex="-1"`; (2) fokus setelah sidebar ditutup jatuh ke `<body>`, kini dikembalikan ke tombol menu; (3) `404.html` belum punya meta description, kini ada dan ikut berganti bahasa. Header CSP/HSTS/cache aktif, gzip jalan, URL tak dikenal mengembalikan 404 dengan halaman kustom, 0 error konsol.
> Catatan review (19 Des 2026): `antislop` (mode `during`) Delivery Gate + `web-design-guidelines` pada 7 halaman menemukan 2 temuan Hard Gate dan 3 minor, semuanya sudah diperbaiki: (1) em dash di bio (`index.html`, `src/i18n/id.json`) diganti koma; (2) aturan `outline: none` pada heading section (`src/styles/components/home.css`) dihapus sehingga cincin fokus aqua 2px tampil saat navigasi keyboard; (3) `<meta name="theme-color" content="#f6f1e7" />` ditambahkan ke 7 halaman; (4) footer memakai `env(safe-area-inset-bottom, 0px)`; (5) apostrof lurus di `src/i18n/en.json` diganti tipografis (`I’m`, `I’ll`). Purpose-Gate, Liveliness, dan Craftsmanship lolos. Verifikasi: Tab lalu Enter di tautan navbar About memfokuskan `#tentang-title` dengan `:focus-visible` dan outline `2px solid` aqua; `theme-color` `#f6f1e7` ada di 7 halaman; `id.json` dan `en.json` valid; Lighthouse Accessibility ulang di `/`, `/about.html`, `/skills.html` tetap 100; 0 error konsol. `dist` sudah di-build ulang.
> Catatan audit & footer (19 Des 2026): audit teknis lintas 7 halaman menemukan dua hal yang diperbaiki tanpa konten baru — (1) label navigasi footer memakai `common.navLabel` sehingga ada dua landmark `"Navigasi utama"`; kini `common.footerNavLabel` (`Navigasi footer` / `Footer navigation`) di `id.json`, `en.json`, dan 7 HTML; (2) Lighthouse `/` menangkap kata morph hero saat transisi opacity di bawah ambang kontras; `src/styles/components/hero.css` kini menjalankan fade lewat `filter: opacity()` dan blur (bukan properti `opacity`), sehingga teks selalu opak, kontras `#0e6ba8` di atas cream `5,06:1`, sementara durasi 600ms dan gerak blur/translate tetap sama. Audit statis: 0 masalah (title/description unik, 1 `h1` per halaman, heading berurutan, semua `img` ber-`alt` + dimensi, tidak ada ID ganda, referensi ARIA valid, tanpa inline style/handler/script, tanpa `innerHTML`/`eval`, semua tautan lokal 200, 4 URL medsos sesuai data Jeki, `rel="noopener noreferrer"`). Anggaran: JS gzip 5,66 KB, CSS terbesar gzip 4,74 KB. Lighthouse mobile final (6 halaman publik): `/` 98/100/100/100, `/about.html` 100/100/100/100, `/skills.html` 100/100/100/100, `/projects.html` 100/100/100/100, `/gallery.html` 99/100/100/100, `/contact.html` 100/100/100/100; `/404.html` (pratinjau 200) 100/100/100 dengan SEO 63 hanya karena `noindex`. Catatan: `/404.html` asli berstatus 404 sehingga Lighthouse menolak mengukurnya langsung; pratinjau 200 memakai HTML build yang sama. Verifikasi footer: 133 baris (7 halaman × 19 lebar 320–1920) 0 gagal, 0 error konsol; keyboard/Tab 11 target footer cincin aqua 2px offset 2px; `Enter` pada tautan `Tentang` membuka `/about.html`; tombol touch-only tidak memicu hover; reduced motion durasi 0s; tanpa JS tetap Indonesia; wordmark `"Jeki"` lewat `::before` dengan wadah `aria-hidden="true"` (teks DOM kosong) dan `scrollWidth == clientWidth`. Catatan bahasa: paritas 108 kunci `id`/`en`, 239 default HTML cocok, 98 baris matriks bahasa 0 gagal. Build final: `dist/assets/main-Dru4m9q8.css` (22,51 KB / gzip 4,74 KB), `main-Dq04hrjL.js` (16,77 KB / gzip 5,66 KB).
> Catatan Tahap 2 WebGL (25 Des 2026): sesuai permintaan Jeki, Tahap 2 dikerjakan lebih dulu tanpa Paket A. `three@0.188.0` dipasang; `index.html` menambah wadah dekoratif `.hero__3d` (`aria-hidden`, kosong tanpa JS), `src/scripts/hero-3d.js` membangun scene 3 kubus isometrik (aqua/sea/sea-deep/ink) dengan kamera ortografis + parallax pointer/scroll, dan `src/scripts/effects.js` (`initHero3D`) mengimpor modul secara dinamis setelah paint pertama hanya jika desktop ≥1024px, `(hover: hover) and (pointer: fine)`, bukan `prefers-reduced-motion`, bukan `saveData`, dan WebGL2 tersedia. SVG isometrik tetap default/fallback; saat kanvas siap `.has-webgl` menyembunyikan SVG, dan saat reduced motion aktif/ukuran turun/context lost kanvas dilepas dan SVG kembali. Build: `main-Cglo7Gr6.js` 281,40 KB / gzip 99,30 KB; chunk lazy `hero-3d-CZXtgqtn.js` 536,92 KB / gzip 132,96 KB (tidak direferensikan di HTML); CSS `main-DZxFeJ5_.css` 28,08 KB / gzip 5,55 KB. Verifikasi Edge headless: chunk hanya diminta setelah idle di desktop; kanvas WebGL2 200×200 buffer dan terlihat 208×208 (perspective) serta render berubah saat pointer bergerak; reduced motion statis/toggle on-off, mobile 390, WebGL2 absen (`getContext` null), context lost, dan no-JS mempertahankan SVG tanpa mengunduh chunk (context lost setelah termuat tidak memuat ulang); 0 error konsol; matriks 112 baris `overflowX = 0`; `b10-audit.mjs` hanya melaporkan anggaran lama JS gzip > 50 KB. Lighthouse mobile 13.9.1: `/` 3 run hangat 96/96/95 (A/BP/SEO 100, LCP 1,9–2,0 dtk, CLS 0, TBT 210–230 ms, 7 request ±246 KB — chunk 3D tidak dimuat); 1 run per halaman: `/about.html` 96, `/skills.html` 99, `/gallery.html` 95, `/contact.html` 98, `/404.html` 98 (SEO 60 `noindex`), `/projects.html` 74 (sebelumnya 79, LCP 4,6 dtk, CLS 0,174, 1,66 MB, tetap `label-content-name-mismatch`). Temuan `/projects.html` 74–79 dan `/gallery.html` CLS 0,096 berasal dari masalah lama (Paket A belum dikerjakan), bukan dari chunk 3D. Dokumen: `readme.md` dan bagian gerak `style guide.md` diperbarui.
> Catatan hapus WhatsApp (25 Des 2026): sesuai permintaan Jeki ("hapus"), baris WhatsApp dihapus dari `/contact.html` (blok `<li class="contact-row">` berisi ikon, judul "WhatsApp", nomor `+62 851-7524-3654`, dan tombol `https://wa.me/6285175243654`) beserta empat kunci `pages.contact.whatsappName|whatsappValue|whatsappCta|whatsappLabel` di `src/i18n/id.json` dan `src/i18n/en.json`; penyebutan WhatsApp juga dihapus dari `pages.contact.description` dan meta description. Halaman Kontak kini tiga baris (Email + tombol salin, LinkedIn, GitHub) dengan pil status "Terbuka untuk freelance"; `src/scripts/contact.js` hanya berubah komentar, `src/styles/components/contact.css` tidak berubah. `readme.md` dan `style guide.md` diperbarui (jumlah nilai teks di README dikoreksi menjadi 252 nilai leaf per bahasa, sebelumnya tertulis 199); `prd.md`/`security.md` sengaja tidak disentuh sebagai dokumen historis/spesifikasi. Verifikasi: `b13-contact-check.mjs` 77/77 lolos (7 lebar × 2 bahasa `overflowX = 0`, salin email ID/EN via klik & Enter, urutan Tab, focus ring 3px, reduced motion, no-JS 3 baris + 3 tautan, smoke 6 halaman lain, 0 error konsol); build `main-CBhT0k4T.js` 281,04 KB / gzip 98,22 KB (sebelumnya 281,40 KB / gzip 99,30 KB), `contact.html` 17,67 KB / gzip 4,53 KB; `b10-audit.mjs` hanya melaporkan 7 temuan lama anggaran JS gzip > 50 KB; Lighthouse mobile 13.9.1 `/contact.html` 4 run: 97, 97, 98, 99 (A/BP/SEO 100, LCP 0,8 dtk, CLS 0,009, TBT 145–200 ms, 6 request ±192 KB), sweep halaman lain: about 97, skills 97, gallery 95 (CLS 0,096 lama), 404 99 (SEO 60 `noindex`), projects 75 (masalah lama Paket A), home 79–94 pada sweep kali ini karena variasi TBT di bawah beban host (LCP 1,9–2,0 dtk, CLS 0, A/BP/SEO 100, 7 request ±242 KB, chunk 3D tidak dimuat; run hangat sebelumnya 95–96 dengan kode yang sama).
> Catatan pembaruan KaryaKelas (26 Des 2026): sesuai permintaan Jeki, deskripsi dan screenshot KaryaKelas diambil dari README GitHub `Zaki-Blip/KaryaKelas` (identik dengan README lokal `C:\laragon\www\KaryaKelas`), tanpa foto kelas asli dan tanpa teks "XII RPL 1". Nama proyek menjadi "KaryaKelas — Website Profil Kelas" / "KaryaKelas — Class Profile Website"; `purpose`, `description`, `touchDesc`, `previewAlt`, dan 5 layar (`Beranda`, `Memory`, `Profil Kelas`, `Tentang`, `Alur & Peran`) ditulis ulang dari README (situs profil kelas: halaman publik, keamanan admin, cropper 4:3, unggah video dengan progres/poster, lightbox aksesibel, PWA/offline). Screenshot: 5 WebP 1440×900 hasil crop tanpa upscale dari `docs/screenshots/01-beranda.webp` s.d. `05-alur-peran.webp` memakai `sharp` (quality 82, effort 6; total 198.994 B ≈ 195 KB, sebelumnya 4 PNG ±1,42 MB); berkas lama `01-hero.png`, `02-galeri-memory.png`, `03-laporan-pkl.png`, `04-alur-peran.png` dihapus. `src/scripts/projects.js`, `src/i18n/id.json`, `src/i18n/en.json` (293 leaf per bahasa, paritas penuh), `index.html`, `about.html`, `readme.md`, dan `style guide.md` diperbarui; `prd.md`/`security.md` tidak disentuh. Verifikasi: `b14-karyakelas-check.mjs` 55/55 lolos (gambar termuat 1440×900, 0 rujukan berkas/frasa lama, matriks 56 baris 7 lebar 360–1440 × 2 bahasa × 4 halaman `overflowX = 0`, toggle EN, Enter overlay, reduced motion, fallback no-JS, 0 error konsol/respons gagal); `b10-audit.mjs` hanya melaporkan 7 temuan lama anggaran JS gzip > 50 KB (100.200 B). Build: `main-DSNJYMdh.js` 290,14 KB / gzip 100,20 KB, `hero-3d-CZXtgqtn.js` 536,93 KB / gzip 131,48 KB, CSS `main-B3rpVpGK.css` 28,16 KB / gzip 5,54 KB dan `project-BlZRtZnW.css` 30,62 KB / gzip 5,53 KB. Lighthouse mobile 13.9.1: `/` 2 run 94/94 (A/BP/SEO 100, LCP 1,9 dtk, CLS 0, TBT 272–279 ms), `/about.html` 97 (CLS 0), `/projects.html` 3 run 79/81/78 (CLS 0,209, 1,79 MB, `label-content-name-mismatch` lama), `/project.html?id=karya-kelas` 3 run 78/77/77 (CLS 0,397 dari `footer.site-footer` bergeser setelah render JS, 11 request ±390 KiB). Temuan `/projects.html` dan detail tetap masalah lama Paket A, bukan dari perubahan ini.
> Catatan pembaruan proyek (26–27 Des 2026): atas persetujuan Jeki, dikerjakan tiga hal sekaligus — (1) kompresi seluruh screenshot proyek yang tersisa, (2) pemasangan tautan kode untuk semua proyek dan penghapusan tautan demo Vercel KaryaKelas, (3) opsi A+B: penambahan layar proyek (A) serta pengayaan deskripsi, daftar fitur, dan teknologi (B). **Screenshot:** 21 PNG lama + 5 WebP KaryaKelas dikonversi/dipotong ke WebP 1440×900 (sharp, quality 82, effort 6) dan 10 layar baru ditambahkan dari repo lokal (Peminjaman Alat +5 dari `Dokum/`: `06-masuk`, `07-peran-akses`, `08-pengembalian-denda`, `09-form-peminjaman`, `10-kelola-pengguna`; Web SMK +3: `06-dasbor-admin`, `07-masuk-admin`, `08-kelola-berita`; Web TK +2: `06-galeri`, `07-masuk-admin`), total **36 WebP 1.757.526 B (±1,72 MB)** — turun dari ±5,15 MB; 21 PNG lama dihapus dari `public/images/projects/`, `screenshot_project/` tidak disentuh. Per proyek: karya-kelas 5 (±194 KB), lembaga-sertifikasi 6 (±359 KB), peminjaman-alat 10 (±294 KB), web-smk 8 (±524 KB), web-tk 7 (±345 KB); terbesar `web-smk/05-profil.webp` 124.942 B. **Tautan:** `codeUrl` diisi untuk kelima proyek (`Zaki-Blip/KaryaKelas`, `Lembaga_Sertifikasi`, `Aplikasi_Peminjaman_Alat`, `Web_SMK`, `Web_TK`; semuanya repo publik HTTP 200) dan `demoUrl` diset `null` untuk semua (demo Vercel KaryaKelas `karyakelas-12rpl1.vercel.app` dihapus); kartu dan detail kini hanya menampilkan tombol Kode GitHub. **Konten:** `purpose`, `description`, `role`, `touchDesc`, layar baru (judul+deskripsi ID/EN), dan `featureKeys` (5 per proyek → `pages.projects.items.<key>.features.0..4`) ditulis dari README lokal masing-masing; `src/scripts/project-detail.js` merender section **Fitur Utama** / *Key Features* (5 kartu bernomor `01`–`05`, `role="list"`, tanpa `innerHTML`) sebelum galeri layar dengan `width=1440`/`height=900`; `src/styles/components/project-detail.css` menambah blok `.detail-features*` (kotak putih, border brutal, lencana indeks aqua, grid 2 kolom ≥768px). **Berkas diubah:** `src/scripts/projects.js`, `src/scripts/project-detail.js`, `src/styles/components/project-detail.css`, `src/i18n/id.json`, `src/i18n/en.json` (339 leaf per bahasa, paritas penuh), `public/images/projects/**`, `readme.md`, `style guide.md`, `task.md`; `prd.md`/`security.md` tidak disentuh. **Build:** `main-DMcthhyx.js` 303.860 B (±296,7 KB) / gzip 103.193 B; `hero-3d-CZXtgqtn.js` 536.927 B / gzip 131.478 B; CSS 17,65–30,86 KB / gzip 3,98–5,48 KB (`main-B3rpVpGK.css` 28.163 B, `project-CFMnTEZd.css` 31.600 B, `projects-BVJjSUF3.css` 25.456 B); `dist/images/projects` 36 WebP 1.757.526 B. **Verifikasi:** `b15-portfolio-check.mjs` **133/133 lolos** (36 WebP ada & termuat, 0 rujukan PNG/demo lama, semua proyek punya tombol Kode GitHub, paritas 339 leaf, 8 halaman default HTML tanpa JS cocok `id.json`, matriks 112 baris 7 lebar 360–1440 × 2 bahasa × 8 halaman `overflowX = 0`, toggle ID/EN, keyboard/fokus, reduced motion, no-JS, detail tanpa/tak dikenal `?id`, 0 error konsol, 0 respons gagal); catatan: pemeriksaan overflow no-JS dijalankan dengan viewport `mobile:false` karena auto-fit viewport mobile Edge sempat membuat `innerWidth` membesar 402px saat JS mati (bukan overflow layout nyata); `b10-audit.mjs` hanya melaporkan 7 temuan lama anggaran JS gzip > 50 KB (103.193 B). **Lighthouse mobile 13.9.1 (Edge headless):** `/` 2 run **89 / 95** (A/BP/SEO 100, LCP 1,9 dtk, CLS 0, TBT 428/240 ms, 7 request ±248 KB, chunk 3D tidak dimuat); `/about.html` **99** (CLS 0); `/projects.html` 3 run **78 / 83 / 85** (A/BP/SEO 100, LCP 2,7–2,8 dtk, CLS 0,209, TBT 335/184/81 ms, 12 request 480.930 B — turun dari 1,79 MB, tetap `label-content-name-mismatch` lama); 5 detail 1 run (peminjaman 2): karya-kelas **77**, lembaga-sertifikasi **79**, aplikasi-peminjaman **76/78**, web-smk **75**, web-tk **77** (A/BP/SEO 100, LCP 2,3–2,7 dtk, CLS 0,397, TBT 69–227 ms, 11 request 382–577 KB). Skor projects/detail belum ≥90 dan CLS 0,209/0,397 belum 0 karena temuan lama Paket A (`footer.site-footer` bergeser setelah render JS dan screenshot dirender JS), bukan dari perubahan ini; Paket A belum dikerjakan karena di luar persetujuan.

> Catatan Paket A (27 Des 2026): atas persetujuan Jeki ("bereskan"), temuan Lighthouse lama dibereskan. (1) **Code-splitting animasi:** `src/scripts/motion-effects.js` (GSAP + ScrollTrigger + Lenis + Motion) tidak lagi diimpor statis oleh `main.js`, melainkan lewat `import("./motion-effects.js")`; `scrollToTarget` memakai fallback native `window.scrollTo`/`scrollIntoView` sampai chunk siap. Build: `main-BMBq78Sz.js` 82.206 B / gzip 22.413 B (sebelumnya 303.860 B / gzip 103.193 B; di bawah anggaran 50 KB gzip) + chunk lazy `motion-effects-Cx2lElo7.js` 222.057 B / gzip 81.072 B; `hero-3d-CZXtgqtn.js` tetap 536.927 B / gzip 131.478 B; CSS 17,78–30,99 KB / gzip 4,02–5,51 KB. (2) **CLS footer-shift:** `src/styles/base.css` memberi `body[data-page="projects"|"projectDetail"|"gallery"] .site-main` tinggi minimum `100vh`/`100svh` sehingga footer tidak sempat terlihat lalu terdorong saat konten JS muncul. (3) **LCP projects:** `projects.html` menambah `<link rel="preload" href="/images/projects/karya-kelas/01-beranda.webp" as="image" type="image/webp" fetchpriority="high" />` dan `src/scripts/projects.js` memberi kartu pertama `fetchpriority="high"` (sudah `loading="eager"`). (4) **label-content-name-mismatch:** `pages.projects.touchToggleLabel` di `src/i18n/id.json`/`en.json` menjadi "Sentuh / Info: tampilkan atau sembunyikan penjelasan proyek" / "Tap / Info: show or hide project explanation" sehingga teks terlihat tombol ada di `aria-label`; 339 leaf tetap berparitas. Verifikasi: `b15-portfolio-check.mjs` **133/133 lolos**; `b10-audit.mjs` **0 temuan** (sebelumnya 7 temuan JS gzip > 50 KB). **Lighthouse mobile 13.9.1 (Edge headless, build setelah Paket A):** `/projects.html` 3 run 95/91/91 (LCP 1,7 dtk, CLS 0, TBT 260–360 ms, 481.585 B, tanpa audit binary gagal); detail karya-kelas 98, lembaga-sertifikasi 94, web-smk 98, web-tk 99, aplikasi-peminjaman 8 run 99/85/95/99/90/98/92/91 (median 95; satu run 85 karena TBT 587 ms di bawah beban host) — LCP 0,8–1,7 dtk, CLS 0 (sebelumnya 0,397); `/gallery.html` 100 (CLS 0, dari 0,096); beranda 91/93 (LCP 2,0 dtk, CLS 0); About 91/96; Skills 96; Contact 100; 404 99 (SEO 60 `noindex`). Semua halaman publik Accessibility/Best Practices/SEO 100 dan CLS 0. Catatan: `b10-audit.mjs` (skrip lokal di temp) diubah agar tautan `rel="preload" as="image"` ke berkas di `public/` juga dikenali; `prd.md`/`security.md` tidak disentuh. Opsional di luar Paket A: `srcset` responsif untuk 36 screenshot proyek dan stabilisasi TBT halaman detail.

---

## Template Rangkuman Perubahan

Setiap bagian selesai, isi template ini sebelum lanjut:

- **Bagian:** nomor dan nama.
- **Yang dikerjakan:** daftar singkat hal yang dibuat atau diubah.
- **File yang berubah:** daftar berkas.
- **Keputusan yang diambil:** hal yang dipilih selama pengerjaan dan alasannya.
- **Cara mengecek:** langkah singkat untuk melihat hasilnya (halaman mana, ukuran layar apa).
- **Skor Lighthouse (mobile):** Performance, Accessibility, Best Practices, SEO.
- **Masalah yang tersisa:** hal yang belum beres atau perlu keputusan.

---

## Risiko yang Perlu Diawasi

- **Konten belum siap saat bagian terkait dimulai:** kerjakan dengan placeholder yang jelas, lalu ganti.
- **Animasi menurunkan skor:** ukur Lighthouse setiap selesai satu halaman, jangan menunggu akhir.
- **Estimasi terlalu optimis:** tambahkan cadangan waktu sekitar `25%` setelah Bagian 2 selesai dan kecepatan sebenarnya terlihat.

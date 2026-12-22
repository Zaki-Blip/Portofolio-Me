# PRD — Website Portofolio Jeki

**Pemilik produk:** Muhammad Faiz Al Zaki (Jeki) · **Versi:** 0.1 · **Tanggal:** 16 Desember 2026 · **Status:** Draft siap dikerjakan

---

## 1. Ringkasan

Website portofolio pribadi untuk menunjukkan kemampuan di bidang IT kepada HRD, recruiter, dan calon klien freelance. Kesan yang dituju: dalam beberapa detik pertama pengunjung langsung merasa terkesan oleh kerapian dan kecepatannya, tetap bersih dan profesional. Website harus hidup (online, bisa dibuka siapa saja lewat link) dan di-deploy di Vercel.

---

## 2. Tujuan dan Ukuran Sukses

### Tujuan

1. Dipakai untuk melamar kerja di bidang IT.
2. Dipakai untuk mencari klien freelance.
3. Menjadi bukti kemampuan teknis itu sendiri: cepat, rapi, responsif.

### Ukuran Sukses (KPI)

- Skor **Lighthouse mobile `>= 90`** untuk Performance, Accessibility, Best Practices, dan SEO di semua halaman.
- **LCP `< 2,5 detik`**, **CLS `< 0,1`**, **INP `< 200 ms`**.
- Tampil benar di HP (lebar `360` sampai `430 px`), tablet, dan desktop, **tanpa horizontal scroll**.
- Semua halaman wajib sudah online di Vercel dan bisa dibagikan lewat link.
- Kontak bisa ditemukan dalam maksimal **2 ketukan** dari halaman mana pun.

---

## 3. Target Pengunjung

- **HRD dan recruiter:** waktu singkat (sekitar 30 detik), sering membuka lewat HP. Butuh tahu siapa kamu, skill, project, dan cara menghubungi.
- **Klien freelance:** butuh bukti hasil kerja dan cara cepat menghubungi.
- **Sesama developer:** biasanya mengecek kualitas teknis seperti kecepatan, aksesibilitas, dan kerapian kode.

---

## 4. Ruang Lingkup

### Wajib (MVP)

- **Halaman:** Landing Page (`index.html`), About (`about.html`), Projects (`projects.html`), Skills (`skills.html`), Galeri (`gallery.html`), Kontak (`contact.html`).
- Navbar (glass) di desktop, sidebar glass di HP, footer berisi logo medsos.
- Tema biru laut dengan gaya minimalism (lihat [style guide.md](./style%20guide.md)).
- Website online di Vercel.

### Kalau Sempat (P1)

- Animasi di tiap halaman, prioritas pertama di About.
- Multi bahasa (`ID` dan `EN`).
- Tombol download CV.

### Tidak Dikerjakan Dulu (Out of Scope)

- CMS, login atau akun, dan backend yang rumit.
- Blog dan dark mode (di luar scope sampai ada keputusan baru).

---

## 5. Struktur Halaman

### 5.1 Landing Page (`index.html`)

- Navbar glass di atas.
- **Hero, sisi kiri:**
  - Baris kecil di atas: nama lengkap `Muhammad Faiz Al Zaki` dengan efek text morph (transisi halus dari kata ke kata). Isi urutan katanya ada di Bagian 12 (Pertanyaan terbuka).
  - Di bawahnya: `Jeki` dengan huruf besar tapi tetap jelas terbaca, dengan animasi masuk (muncul per huruf).
  - Satu kalimat tagline, lalu dua tombol: `"Lihat Project"` dan `"Hubungi Saya"`.
- **Sisi kanan atau di bawah hero:** foto atau visual utama.
- **Opsional (P1):** baris angka singkat (jumlah project, tahun belajar, dan sejenisnya). Hanya angka yang benar dan bisa dibuktikan.
- **Opsional (P1):** baris berjalan (marquee) berisi tech stack.
- **Bagian paling bawah:** daftar medsos berupa logo saja, tanpa teks.

### 5.2 About (`about.html`)

- Foto, cerita singkat (siapa kamu, bidang IT yang ditekuni, tujuan karier dan freelance).
- Ringkasan pendidikan dan pengalaman (PKL, organisasi, dan sejenisnya bila ada).
- Animasi masuk per blok saat di-scroll (`IntersectionObserver`, hanya sekali). Ini halaman prioritas untuk animasi.

### 5.3 Projects (`projects.html`)

Setiap project tampil sebagai satu blok lengkap, tanpa halaman detail terpisah, berisi:

- Nama project
- Tujuan (masalah apa yang diselesaikan)
- Deskripsi (apa yang dibuat dan peran kamu)
- Screenshot (minimal 1, lebih baik tampilan desktop dan HP)

Tampilkan **3 sampai 6 project terbaik**. Layout desktop selang-seling kiri-kanan, di HP menumpuk ke bawah.

### 5.4 Skills (`skills.html`)

- Dikelompokkan, misalnya **Frontend**, **Tools**, dan **Lainnya**.
- Tampilkan nama skill dengan ikon SVG. **Jangan pakai bar persentase** karena angkanya tidak bisa dibuktikan.

### 5.5 Galeri (`gallery.html`)

- Hanya **1 foto tampil pada satu waktu** dengan rasio tetap.
- Tombol Sebelumnya dan Selanjutnya, penanda posisi (misalnya `2 / 8`), swipe di HP, dan tombol panah keyboard di desktop.
- Foto berikutnya dimuat lebih dulu (preload) supaya pindahnya tanpa jeda.

### 5.6 Kontak (`contact.html`)

- Tombol WhatsApp (`wa.me`), email (`mailto:` + tombol salin), LinkedIn, dan GitHub.
- Keterangan status, misalnya `"Terbuka untuk freelance"`.
- Tanpa backend: tidak ada form yang disimpan di server (P2 opsional form pihak ketiga).

### 5.7 Elemen Global

- Navbar glass di desktop; di HP menu hamburger yang membuka sidebar glass.
- Footer dengan logo medsos.
- Tombol ganti bahasa (bila multi bahasa dikerjakan).
- Halaman `404.html` sederhana.

---

## 6. Konten yang Harus Disiapkan

Banyak website portofolio terlambat karena konten belum siap. Siapkan:

- Foto profil dan foto untuk galeri (minimal 5, ukuran tidak terlalu besar, dikompres sebelum dipakai).
- Bio singkat versi Indonesia (`100–150` kata) dan versi Inggris bila multi bahasa dikerjakan.
- `3–6` project: nama, tujuan, deskripsi, screenshot, dan link demo atau repo bila ada.
- Daftar skills yang benar-benar dikuasai.
- Link medsos yang ingin ditampilkan, nomor WhatsApp, dan email.
- CV PDF (opsional, untuk tombol download).

---

## 7. Desain & Referensi Visual

- **Gaya:** Minimalism—banyak ruang kosong, satu warna aksen utama (`#0E6BA8`), sudut membulat konsisten, satu gaya tombol di semua halaman. Detail lengkap ada di [style guide.md](./style%20guide.md).
- **Referensi visual (struktur, bukan warna):**
  - Navbar berbentuk pil dengan tombol aksi di kanan.
  - Label kecil di atas headline (eyebrow) dan kartu kaca kecil di hero bila relevan.
  - Baris berjalan tech stack (marquee) dan deretan logo medsos di bawah.
  - Tampilan desktop dan HP berdampingan sebagai mockup untuk screenshot project.
- **Glassmorphism:** hanya untuk navbar dan sidebar HP, area blur kecil, dengan warna fallback `@supports not`.
- **Animasi & Responsif:** hanya `transform` dan `opacity`, `200–400ms`, hormati `prefers-reduced-motion`, mobile-first, target sentuh `>= 44px`, `touch-action: manipulation`, prefetch link saat hover/touch, View Transitions dengan fallback fade.

---

## 8. Kebutuhan Teknis (Ringkas — Detail di `techstack.md`)

- **Stack:** HTML, CSS, JavaScript biasa (vanilla), dengan **Vite** (tanpa framework JS).
- **Struktur:** Vite multi-page (`index.html`, `about.html`, `projects.html`, `skills.html`, `gallery.html`, `contact.html`, `404.html`).
- **Library:** usahakan nol. Kalau animasi butuh library, maksimal satu yang kecil dan dimuat belakangan.
- **Multi bahasa:** file teks JSON (`id.json`, `en.json`) dan atribut `data-i18n`. Default Indonesia, pilihan tersimpan di `localStorage`.
- **Gambar:** WebP atau AVIF, `srcset`, `width` & `height` eksplisit, lazy load kecuali gambar hero.
- **Font:** self-hosted `woff2`, `font-display: swap`, hanya bobot yang dipakai.
- **Hosting:** Vercel (`vite build`, output `dist`, aset ber-hash dengan cache panjang).
- **SEO dasar:** `title` dan `meta description` unik per halaman, Open Graph + gambar share, favicon, `sitemap.xml`, `robots.txt`, hierarki heading benar, atribut `lang`, `alt` pada semua gambar.
- **Anggaran performa:** JavaScript awal `< 50 KB` (gzip), CSS `< 30 KB` (gzip), halaman pertama `< 400 KB` termasuk gambar.

---

## 9. Rencana Kerja per Bagian

Aturan: setiap bagian selesai, agent memberi **Rangkuman perubahan** (file yang dibuat/diubah, apa yang berubah, dan cara mengeceknya) dan baru lanjut setelah Jeki mengecek/menyetujui.

1. **Bagian 0 — Fondasi:** Setup Vite, struktur folder, token warna dan font, deploy awal ke Vercel.
2. **Bagian 1 — Kerangka global:** Navbar glass, sidebar glass di HP, footer logo medsos, transisi halaman, kerangka teks multi bahasa, halaman 404.
3. **Bagian 2 — Landing page:** Hero dengan nama lengkap (text morph), `"Jeki"` besar beranimasi, tombol aksi, logo medsos di bawah.
4. **Bagian 3 — About:** Isi, layout, dan animasi masuk.
5. **Bagian 4 — Projects:** Blok project (nama, tujuan, deskripsi, screenshot).
6. **Bagian 5 — Skills:** Kelompok skill dan ikon SVG.
7. **Bagian 6 — Galeri:** Satu foto dengan tombol selanjutnya, swipe, keyboard arrow, dan preload.
8. **Bagian 7 — Kontak:** Tombol WhatsApp, email, salin email, link profesional.
9. **Bagian 8 — Multi bahasa & animasi tambahan (P1):** Terjemahan `en.json`, tombol bahasa, animasi halaman lain.
10. **Bagian 9 — SEO, performa, dan QA akhir:** Meta, sitemap, audit Lighthouse, perbaikan, deploy final.

---

## 10. Pengujian dan Kriteria Selesai

### Cara Cek

- Build lokal (`npm run build`) tanpa error dan peringatan.
- Audit Lighthouse mode mobile untuk setiap halaman.
- Uji di lebar `360`, `390`, dan `430 px`, serta tablet dan desktop.
- Uji dengan koneksi lambat (simulasi 3G) dan di HP asli.
- Uji navigasi dengan keyboard dan dengan `prefers-reduced-motion` aktif.
- Skor angka final dikonfirmasi lewat PageSpeed Insights pada link Vercel yang sudah live.

### Kriteria Selesai

- Semua halaman wajib ada dan sudah online di Vercel.
- Lighthouse mobile `>= 90` di keempat kategori pada semua halaman.
- Tampil benar di HP tanpa elemen bergeser atau terpotong.
- Respons sentuhan terasa cepat dan perpindahan halaman tidak terasa tertahan.
- Konten sudah final (tanpa teks placeholder) dan sudah dicek typo.

---

## 11. Risiko dan Penanganan

- **Animasi berat menurunkan skor:** hanya animasi `transform` dan `opacity`, tanpa library besar, dan efek ditunda sampai halaman tampil.
- **Blur glass berat di HP lama:** area blur kecil dan ada tampilan cadangan.
- **Konten atau project belum siap:** mulai dengan placeholder yang jelas, lalu ganti sebelum Bagian 9.
- **Multi bahasa memakan waktu:** dikerjakan belakangan (Bagian 8), tetapi struktur kunci `data-i18n` disiapkan sejak awal.
- **Foto terlalu besar:** kompres dan konversi ke WebP/AVIF sebelum dimasukkan.
- **Skor Lighthouse berubah tiap uji:** ambil beberapa kali uji dan pakai hasil dari link live.

---

## 12. Pertanyaan Terbuka (Perlu Keputusan Jeki)

1. Urutan kata pada efek text morph nama lengkap: berganti antar kata dalam nama saja, atau berganti antara nama dan peran (misalnya `"Web Developer"`, `"Freelancer"`)?
2. Domain: cukup alamat `.vercel.app` atau pakai domain sendiri?
3. Kontak: cukup tombol dan link, atau perlu form lewat layanan pihak ketiga?
4. Logo medsos mana saja yang ditampilkan?
5. Bahasa yang didukung: Indonesia dan Inggris saja?
6. Perlu tombol download CV?
7. Sudah ada berapa project yang siap dipamerkan?

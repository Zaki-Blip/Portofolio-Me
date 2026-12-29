# Style Guide — Website Portofolio Jeki

**Pemilik:** Muhammad Faiz Al Zaki (Jeki) · **Versi:** 0.1 · **Tanggal:** 16 Desember 2026 · **Pasangan dari:** [prd.md](./prd.md)

---

## 1. Prinsip Desain

1. **Minimalism:** satu hal penting per layar, banyak ruang kosong.
2. **Biru laut sebagai pembeda:** biru dipakai untuk hal yang penting (judul, tombol utama, aksen). Cream dan putih menjadi latar.
3. **Cepat itu bagian dari desain:** efek yang memberatkan HP tidak dipakai.
4. **Konsisten:** satu gaya tombol, satu gaya kartu, satu skala jarak di semua halaman.
5. **Terbaca dulu, keren kemudian:** animasi tidak boleh menutupi isi.

### Standar Tambahan dari Skills (`antislop`, `frontend-design`, `design-taste-frontend`)

- **Purpose Test:** setiap teknik visual (glassmorphism, bayangan, transisi, badge) harus punya alasan jelas (hierarki, identitas, atau keterbacaan). Jika tidak ada alasan, hapus.
- **Anti-Slop Check:** hindari gradien biru-ungu generik, glow berlebihan, latar grid blueprint tanpa fungsi, card seragam dengan radius pil semua, atau teks placeholder/klaim palsu.
- **Equal Edges & Visual Framing:** tepi kiri dan kanan konten konsisten di semua section. Tidak ada caption/deskripsi di bawah gambar/render kecuali diperlukan secara fungsional; kredit lisensi (jika ada) cukup satu baris di footer.
- **Content-Driven Composition:** setiap section hadir karena kontennya memang dibutuhkan, bukan sekadar mengisi template.

---

## 2. Warna

Semua warna dipakai lewat variabel CSS (lihat Bagian 12). **Jangan menulis kode warna hex/rgba langsung di komponen.**

| Token | Nilai | Peran |
|---|---|---|
| `--color-sea` | `#0E6BA8` | Biru laut: tombol utama, link, ikon aktif |
| `--color-sea-deep` | `#0A3D62` | Biru dalam: judul, teks penekanan, footer |
| `--color-sea-light` | `#BFE3F0` | Biru muda: latar blok aksen, chip skill, hover lembut |
| `--color-aqua` | `#2FB5C9` | Aqua: highlight kecil dan garis dekoratif |
| `--color-cream` | `#F6F1E7` | Cream: latar halaman utama |
| `--color-white` | `#FFFFFF` | Putih: kartu, panel, permukaan |
| `--color-text` | `#0B1F2E` | Teks utama: teks isi |
| `--color-text-muted` | `#4A6275` | Teks pendukung: keterangan dan label kecil |
| `--color-line` | `#D9E4EA` | Garis tipis: border dan pemisah |

### Aturan Pemakaian Warna

- Komposisi kira-kira: **cream 55%, putih 20%, biru 25%**.
- Teks putih di atas biru laut `#0E6BA8` memiliki rasio kontras sekitar `5,7:1` (aman untuk teks biasa).
- **Aqua `#2FB5C9` jangan dipakai sebagai warna teks** di atas putih atau cream karena kontrasnya terlalu rendah. Pakai hanya untuk dekorasi dan cincin fokus.
- Teks pendukung `#4A6275` wajib dicek kontrasnya di atas cream `#F6F1E7` sebelum dipakai untuk teks kecil. Bila kurang dari `4,5:1`, gelapkan.
- **Latar berwarna (revisi 17 Des 2026, permintaan Jeki):** latar halaman tidak lagi cream datar, melainkan lapisan tetap `body::before` berisi gradasi radial: biru muda di kiri atas, aqua di kanan atas, kuning hangat di kanan bawah, dan peach di kiri bawah di atas dasar cream. Warnanya hanya lewat token `--color-glow-{sea,aqua,sun,peach}`. Header HP memakai kaca yang sama dengan navbar desktop agar latar tetap terlihat samar.

---

## 3. Tipografi

### Font

- **Sora** (bobot `500`, `600`, `700`): nama `"Jeki"`, nama lengkap kecil, dan seluruh heading.
- **Inter** (bobot `400`, `500`): teks isi, tombol, navigasi, label.
- **Instrument Serif miring** (disepakati 20 Des 2026): maksimal satu kata aksen per halaman, saat ini dipakai di heading `/projects.html` (`bangun.` / `built.`). Self-hosted `instrument-serif-italic-latin.woff2` (22.128 byte), `font-display: swap`, hanya di-preload dan dimuat di halaman Projects.

### Skala Tipografi (memakai `clamp()`)

- **Nama "Jeki":** `clamp(4rem, 15vw, 9rem)`, Sora `700`, `letter-spacing: -0.03em`, `line-height: 0.9`.
- **Nama lengkap (baris kecil):** `clamp(0.875rem, 2.6vw, 1.125rem)`, Sora `500`, jarak huruf sedikit lebar.
- **H1 halaman:** `clamp(2rem, 6vw, 3.5rem)`, Sora `700`.
- **H2 section:** `clamp(1.5rem, 4vw, 2.25rem)`, Sora `600`.
- **H3:** `1.25rem`, Sora `600`.
- **Teks isi:** `1rem`, `line-height: 1.65`, Inter `400`.
- **Teks kecil / label:** `0.875rem`, Inter `500`.

### Aturan Tipografi

- Panjang baris teks isi maksimal sekitar **65 karakter** (`max-width: 65ch`).
- Font disimpan di proyek sendiri (**self-hosted `woff2`**), `font-display: swap`, hanya bobot yang dipakai.
- Nama `"Jeki"` harus tetap terbaca jelas di lebar `360px` dan tidak boleh terpotong atau menyebabkan horizontal scroll.

---

## 4. Jarak, Grid, dan Bentuk

- **Skala jarak:** `4, 8, 12, 16, 24, 32, 48, 64, 96 px`. Jangan memakai angka di luar skala.
- **Container:** lebar maksimal `1120px`, padding samping `20px` di HP, `32px` di tablet dan desktop.
- **Grid:** `4` kolom di HP, `8` di tablet, `12` di desktop.
- **Jarak antar section:** `64px` di HP, `96px` di desktop.
- **Radius:** `12px` (elemen kecil), `20px` (kartu), `999px` (tombol dan navbar berbentuk pil).
- **Border:** `1px` warna `--color-line` (`#D9E4EA`).
- **Bayangan:** satu level lembut saja: `0 8px 24px rgba(10, 61, 98, 0.08)`.

---

## 5. Glassmorphism

**Hanya untuk navbar (desktop) dan sidebar (HP).** Tidak dipakai di kartu, modal, atau elemen lain secara bersamaan. **Pengecualian (disepakati 20 Des 2026):** lencana kecil `"Contoh data"` di atas screenshot kartu proyek boleh memakai kaca yang sama; badan kartu tetap putih solid dan tidak ada kaca lain di halaman Projects.

- **Latar:** `rgba(255, 255, 255, 0.55)`
- **Blur:** `backdrop-filter: blur(14px) saturate(140%)`
- **Border:** `1px solid rgba(255, 255, 255, 0.6)`
- **Bayangan:** `var(--shadow-soft)`
- **Cadangan (fallback)** bila browser tidak mendukung blur (`@supports not (backdrop-filter: blur(1px))`): `rgba(246, 241, 231, 0.96)`.
- Jaga area blur tetap kecil. Jangan menumpuk beberapa elemen blur sekaligus.
- Pastikan teks di atas kaca tetap memiliki kontras minimal `4,5:1` di atas latar apa pun.

---

## 6. Komponen

### Tombol

- **Primer:** latar `--color-sea`, teks `--color-white`, bentuk pil (`999px`), tinggi minimal `48px`.
- **Sekunder:** latar `--color-white`, border `--color-sea`, teks `--color-sea`.
- **Ghost:** tanpa latar, teks `--color-sea-deep`, garis bawah saat hover.
- **Status:**
  - `hover`: sedikit lebih gelap (hanya dibungkus `@media (hover: hover)` agar tidak lengket di HP).
  - `active`: `transform: scale(0.97)` seketika.
  - `focus-visible`: cincin `2px` `--color-aqua` dengan `outline-offset: 2px`.
  - `disabled`: kontras/opacity menurun jelas dan `pointer-events: none`.
- **Respons sentuh langsung:** `touch-action: manipulation`.

### Navbar (desktop)

- Bentuk pil kaca, melayang di atas dengan jarak `16px` dari tepi.
- **Kiri:** logo atau inisial.
- **Tengah:** label mengikuti bahasa aktif: ID `Beranda`, `Tentang`, `Proyek`, `Keahlian`, `Galeri`, `Kontak`; EN `Home`, `About`, `Projects`, `Skills`, `Gallery`, `Contact`.
- **Kanan:** satu tombol bahasa (kode bahasa tujuan, `EN` saat halaman Indonesia / `ID` saat halaman Inggris) dan tombol `"Hubungi Saya"` / `"Contact Me"`.
- Menu aktif diberi penanda garis atau latar `--color-sea-light`.

### Sidebar (HP)

- Tombol hamburger berukuran minimal `44px × 44px` di kanan atas.
- Panel kaca masuk dari kanan, lebar sekitar `80%` layar, dengan lapisan backdrop gelap tipis di belakangnya.
- Item menu setinggi minimal `48px`, bisa ditutup dengan ketukan di luar panel, tombol tutup, atau tombol `Escape`.

### Judul Section

- Label kecil di atas (eyebrow) berhuruf kapital kecil, lalu `H2`. Contoh: `PROYEK` lalu `Yang sudah saya bangun.` (EN: `PROJECTS` lalu `Things I have built.`).

### Kartu Proyek

- Latar `--color-white` (putih solid), radius `20px`, border `1px solid var(--color-line)`, bayangan `var(--shadow-soft)`.
- Grid: 1 kolom di HP/tablet, 2 kolom di desktop `≥1024px`. Kartu pertama boleh menjadi kartu unggulan selebar grid dengan komposisi horizontal (screenshot kiri, isi kanan).
- Isi berurutan: screenshot rasio `16:10`, nama, tujuan (1 kalimat), deskripsi, chip teknologi bergaya Chip Keahlian, lalu tombol Demo/Kode hanya bila URL `http`/`https` valid tersedia (`target="_blank"` + `rel="noopener noreferrer"`).
- Screenshot sementara memakai placeholder gradasi dari token warna + nama proyek + label `"Screenshot contoh"`; lencana kaca kecil `"Contoh data"` di pojok kiri atas menandai bahwa datanya contoh. Jangan mengarang screenshot atau tautan.
- Screenshot asli: WebP `16:10` **1440×900 px**, quality 82 / effort 6 (±11–125 KB per berkas; terbesar `web-smk/05-profil.webp` 124.942 B), total 36 berkas ±1,72 MB di `public/images/projects/`; berkas PNG lama sudah dihapus dari folder runtime (sumber mentah tetap di `screenshot_project/`). `srcset` opsional 800×500, `width`/`height` eksplisit (`1440`/`900`), `loading="lazy"`, dan `alt` lewat i18n. Bingkai mockup perangkat belum dipakai.
- Halaman detail proyek (`/project.html?id=<id>`): hero (judul, tujuan, deskripsi, peran), chip teknologi, tombol tautan (`codeUrl`/`demoUrl` hanya tampil bila URL `http(s)` valid), section **Fitur Utama** / *Key Features* (5 kartu bernomor `01`–`05` dari `featureKeys`), lalu galeri layar 1440×900 dengan caption. Semua teks lewat `pages.projects.items.<key>` dan `pages.projectDetail` di `id.json`/`en.json`.
- Hover hanya pada `(hover: hover) and (pointer: fine)` dan saat `prefers-reduced-motion: no-preference`: kartu terangkat `translateY(-2px)` dan screenshot membesar `scale(1.03)`. Reduced motion dan perangkat sentuh tanpa transform.

### Chip Keahlian

- Latar `--color-sea-light`, teks `--color-sea-deep`, radius pil, ikon SVG `20px` di kiri.
- Tanpa bar persentase.

### Galeri

- Satu slide tampil pada satu waktu dengan rasio tetap: `4:5` di HP (<640px) dan `16:10` mulai 640px, agar bentuknya tidak melompat (`CLS = 0`). Semua slide ditumpuk di satu sel grid sehingga tinggi panel mengikuti slide tertinggi.
- Panel putih solid `--color-white` dengan radius `20px`, border `1px solid var(--color-line)`, bayangan `var(--shadow-soft)`; tidak memakai kaca. Placeholder foto memakai gradasi token + nomor + nama slide + pil putih solid `"Contoh foto"`; keterangan contoh ditandai `"Contoh keterangan"`.
- Tombol Sebelumnya dan Selanjutnya berbentuk lingkaran `48px` (target sentuh minimal `44px`), penanda posisi `"1 / 5"` dengan `aria-live="polite"`, putar balik antar slide; hover hanya pada `(hover: hover) and (pointer: fine)`.
- Swipe horizontal di HP lewat pointer events dengan ambang `40px` (`touch-action: pan-y` agar scroll vertikal tetap jalan) dan tombol panah kiri/kanan saat fokus di area galeri. Transisi hanya `transform`/`opacity`; reduced motion mematikan transisi dan geser.
- Foto asli: WebP `16:10` (1600×1000 px, opsional 800×500 untuk `srcset`), `object-fit: cover` (terpotong di bingkai `4:5` HP), `width`/`height` eksplisit, `loading="lazy"` (slide pertama eager), `alt` lewat i18n, dan preload slide berikutnya via `new Image()`. Tanpa JS, hanya pesan fallback Indonesia yang tampil.
- Panel memakai `data-reveal`, tetapi karena berada di atas lipatan saat halaman dibuka, `initReveal()` sengaja membiarkannya tampil langsung (opacity 1) tanpa fade agar LCP/CLS aman; elemen di bawah lipatan baru mendapat `.is-reveal` → `.is-visible`.

### Kontak

- Pengantar editorial mengikuti pola Projects/Galeri: eyebrow `KONTAK` (Sora 600, kapital, `--color-sea`, tracking lebar), H1 `Mari bicara.` / EN `Let’s talk.` (`--text-h1`), lalu lead Sora 500 `--text-h3` `--color-sea-deep` maksimal `46ch`.
- Satu panel putih solid `--color-white` (radius `--radius-md`, border `1px solid var(--color-line)`, `--shadow-soft`, lebar maksimal `880px`); tanpa kaca dan tanpa form. Di dalamnya pil status `"Terbuka untuk freelance"` / EN `"Open to freelance"` (`--color-sea-light`, teks `--color-sea-deep`, titik `--color-aqua`, radius pil) lalu tiga baris kanal nyata: Email, LinkedIn, GitHub (baris WhatsApp dihapus 25 Des 2026).
- Tiap baris: tile ikon `--color-sea-light` berukuran minimal `44px` (`56px` mulai `640px`), nama kanal Sora 600 `--text-h3`, nilai `--text-small` `--color-text-muted` dengan `overflow-wrap: anywhere` agar email panjang tidak memicu scroll horizontal. Mulai `640px` aksi pindah ke kolom kanan dan sejajar ke kanan; di HP aksi turun selebar baris.
- Tombol (semua minimal `48px` tinggi, ikon panah `16px` `aria-hidden`, dan `aria-label` i18n yang menyebut tujuan): Email `"Kirim email"` (primer, `mailto:muhammadfaizalzaki01@gmail.com`) + `"Salin email"` (sekunder, `<button type="button">`); LinkedIn `"Buka LinkedIn"` dan GitHub `"Buka GitHub"` (sekunder, `target="_blank"` + `rel="noopener noreferrer"`).
- Salin email: `navigator.clipboard.writeText` atas alamat persis dari `data-copy-value`, dengan fallback `textarea` sr-only + `document.execCommand("copy")` yang mengembalikan fokus ke tombol. Umpan balik tampil di region `role="status" aria-live="polite" aria-atomic="true"` dengan tinggi minimum terpesan (`min-block-size: 1.4em`) agar `CLS = 0`: `"Tersalin"` / EN `"Copied"` (atau pesan gagal + kelas `.is-error`), lalu dikosongkan setelah ±2,2 dtk; toggle bahasa saat umpan balik tampil langsung membersihkannya. Atribut `hidden` pada tombol salin dan region umpan balik ditangani `.contact__panel [hidden]`, sehingga tanpa JS keduanya tidak tampil sementara tiga kanal dan tautannya tetap berfungsi.
- Tidak ada form, backend, atau layanan pihak ketiga (P2 belum diperlukan). Semua teks lewat `id.json`/`en.json`; hover hanya `(hover: hover) and (pointer: fine)`; reduced motion mematikan transisi dan tekan tombol. Panel ber-`data-reveal` berada di atas lipatan (top ±320–366px) sehingga `initReveal()` sengaja menampilkannya langsung tanpa fade; tombol tetap memakai transisi tekan/hover ringan.

### Ikon Medsos

- Logo saja, tanpa teks. Ukuran ikon `24px` di dalam area sentuh minimal `44px × 44px`.
- Tiap ikon wajib punya `aria-label`, misalnya `"GitHub"`.

### Tombol Bahasa

- Dua opsi (`ID` dan `EN`). Bahasa aktif diberi penanda jelas (`aria-pressed` atau status aktif).

### Footer

- **Pita dan baris atas minimal (revisi 19 Des 2026):** latar `--color-sea-deep` selebar layar penuh, menempel di dasar halaman tanpa jarak samping maupun bawah, dengan ruang aman bawah `env(safe-area-inset-bottom, 0px)`. Isinya sejajar container: logo `JQ` dalam tile cream (tetap terlihat di atas biru tua), 6 tautan navigasi, 4 ikon medsos putih, dan satu baris hak cipta `© <tahun> Muhammad Faiz Al Zaki`.
- **Susunan:** di HP logo dan ikon medsos sebaris, navigasi 2 baris × 3 tautan, lalu hak cipta; di desktop ≥1024px logo di kiri, navigasi di tengah, medsos di kanan, hak cipta di bawah. Semua target sentuh minimal `44px × 44px`; hover hanya aktif pada `(hover: hover) and (pointer: fine)`; cincin fokus tetap `2px` aqua; reduced motion mematikan transisi.
- **Wordmark besar `"Jeki"`:** teks CSS dekoratif lewat `::before` (bukan informasi, wadah `aria-hidden="true"`, `pointer-events: none`, `user-select: none`), Sora `700`, ukuran fluid `clamp(2.75rem, 32vw, 38rem)`, `line-height: 0.9`, `letter-spacing: -0.04em`, warna cream opasitas `0.14` di atas `--color-sea-deep`. Wadah `overflow: hidden` memotong bagian bawah huruf (`height: 0.62em` di HP, `0.5em` pada ≥640px). Ukuran dikecilkan 21 Des 2026 (dari `48vw`/`0.68em`) dan padding baris atas dirapatkan menjadi `24px 16px` dengan gap `12px` agar footer tidak mendominasi halaman; tinggi total kini ±294px di 390px dan ±347px di 1440px (sebelumnya 367px/533px).

---

## 7. Gerak dan Animasi (Integrasi `animate`, `animation-performance`, `emil-design-eng`)

- **Token waktu:** cepat `150ms`, standar `250ms`, lambat `400ms` (seluruh interaksi UI di bawah `300ms`; modal/drawer `200–400ms`).
- **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` untuk masuk (`--ease-out`), dan kurva `ease-out` / `ease` untuk hover/state. **Jangan pernah memakai `ease-in` pada elemen UI yang masuk** karena terasa lambat di awal.
- **Properti aman (GPU/compositor-only):** hanya animasikan `transform` dan `opacity` (`clip-path` jika memang diperlukan). **Dilarang menganimasikan `width`, `height`, `top`, `left`, `margin`, `padding`, atau menulis `transition: all`.**
- **Jangan mulai dari `scale(0)`:** gunakan `scale(0.95)`–`scale(0.97)` + `opacity: 0`.
- **Muncul saat di-scroll:** naik `12px` sambil muncul, memakai `IntersectionObserver`, hanya sekali (`unobserve` setelah tampil).
- **Elemen di atas lipatan:** `initReveal()` hanya menandai elemen dengan `top >= 0,9 × tinggi viewport`; panel yang sudah terlihat saat halaman dibuka sengaja tampil langsung tanpa fade agar tidak menunda LCP atau memicu CLS.
- **"Jeki" saat masuk:** huruf muncul bergantian dengan jeda sekitar `40ms` per huruf, total di bawah `600ms`.
- **Text morph nama lengkap:** kata lama menghilang dengan blur `0` ke `6px` dan fade, kata baru muncul dengan arah kebalikan. Sekitar `600ms` per pergantian dan jeda tampil `2` detik. Tidak berjalan bila `prefers-reduced-motion: reduce` aktif (tampil statis).
- **Pindah halaman:** fade dan geser `8px`, total sekitar `250ms` (View Transitions API + fallback fade biasa), dengan prefetch saat sentuh atau hover.
- **Respons sentuh:** umpan balik visual (`scale(0.97)`) muncul seketika (`100–160ms`), tanpa menunggu animasi lain.
- **Reduced motion:** semua gerak besar dimatikan lewat `@media (prefers-reduced-motion: reduce)`, sisakan fade singkat atau perubahan instan.
- **Aksen 3D CSS/SVG (Tahap 1, 25 Des 2026):** hero memakai objek isometrik SVG dekoratif (`aria-hidden="true"`, `pointer-events: none`) + parallax pointer/scroll lewat variabel `--hero-*`; kartu `[data-tilt-card]` memakai `perspective(1000px) translate3d(...) rotateX/rotateY`, layer kedalaman media/isi, dan hard shadow yang bergeser lewat `--tilt-*`. Hanya di `(hover: hover) and (pointer: fine)` dan `prefers-reduced-motion: no-preference`; reduced motion mereset semua transform. Hover Motion menggerakkan `--tilt-lift`, bukan `transform`/`box-shadow` inline, agar tidak menimpa tilt.
- **Objek WebGL Three.js (Tahap 2, 25 Des 2026):** `three@0.188.0` hanya diimpor dinamis lewat `src/scripts/hero-3d.js` setelah paint pertama di beranda desktop ≥1024px pointer halus, tidak saat reduced motion/`saveData`/WebGL2 tidak tersedia. Scene: 3 kubus isometrik palet `--color-aqua`, `--color-sea`, `--color-sea-deep`, garis `--color-ink`; kamera ortografis; parallax pointer/scroll dibatasi halus; render berhenti saat hero di luar viewport/tab tersembunyi. SVG isometrik tetap jadi tampilan default dan fallback saat mobile, reduced motion, tanpa JS, WebGL gagal, atau `webglcontextlost`. Jangan menaruh konten/teks di kanvas; canvas `aria-hidden="true"` dan `pointer-events: none`.
- **Chunk animasi lazy (27 Des 2026):** `src/scripts/motion-effects.js` (GSAP + ScrollTrigger + Lenis + Motion) tidak diimpor statis oleh `main.js`; `main.js` memuatnya lewat `import("./motion-effects.js")` setelah konten utama dirender. Hasil build: `main-*.js` ±82 KB (±22,6 KB gzip, memuat `Fitur Utama` & URL proyek) dan chunk `motion-effects-*.js` ±222 KB / gzip ±82 KB yang dimuat terpisah; `scrollToTarget` memakai fallback `window.scrollTo`/`scrollIntoView` native selama chunk belum siap. Halaman Projects, Detail, dan Galeri yang kontennya dirender JS memberi `.site-main` tinggi minimum `100vh`/`100svh` agar footer tidak sempat terlihat di viewport lalu bergeser saat konten muncul (CLS 0). Screenshot pertama `/projects.html` di-preload (`rel="preload" as="image" fetchpriority="high"`) dan diberi `loading="eager"` + `fetchpriority="high"`. `aria-label` tombol overlay kartu/tombol layar diawali teks terlihatnya (`pages.projects.touchToggleLabel`: “Sentuh / Info: …” / “Tap / Info: …”) agar lolos `label-content-name-mismatch`.

---

## 8. Ikon dan Gambar

- Ikon berformat **SVG**, dimasukkan langsung (inline) atau lewat satu SVG sprite, bukan font ikon.
- Gaya ikon garis tipis (`stroke-width: 1.5px`), ujung membulat (`stroke-linecap: round`, `stroke-linejoin: round`).
- Foto dan screenshot: **WebP atau AVIF**, ukuran disesuaikan layar (`srcset` + `sizes`), `width` dan `height` eksplisit di HTML, `loading="lazy"` kecuali gambar hero (`fetchpriority="high"` + eager).
- Teks `alt` wajib pada semua gambar yang bermakna. Gambar dekoratif diberi `alt=""` dan `aria-hidden="true"`.
- Foto profil: latar bersih, pencahayaan terang, dikompres sampai di bawah `150 KB`.

---

## 9. Gaya Tulisan (Copy) & Prinsip `humanize-writing`

- Kalimat singkat, aktif, dan langsung ke inti. Hindari kata hiperbola AI seperti *"sangat"*, *"luar biasa"*, *"revolusioner"*, *"inovatif"*, *"seamless"*, atau pola klise *"bukan hanya X, tapi Y"*.
- Sebut hal yang bisa dibuktikan (apa yang dibuat, alat yang dipakai, hasilnya).
- Konsisten memakai `"saya"` di seluruh halaman bahasa Indonesia.
- Judul tombol berupa kata kerja: `"Lihat Proyek"`, `"Hubungi Saya"` (EN: `"See Projects"`, `"Contact Me"`).
- Mode Indonesia memakai istilah umum berbahasa Indonesia (proyek, keahlian, situs web, basis data, peramban, ponsel, pekerjaan lepas, pengembang web); nama teknologi, merek, dan istilah teknis yang lazim (Backend, Web, PHP, Laravel, MySQL, JavaScript, HTML, CSS, Bootstrap, Dart, Flutter, Java, Next.js, TypeScript, Prisma, Filament) tetap.
- Mode Inggris memakai kalimat pendek dan kata umum; placeholder tidak menyebut kode internal bagian (mis. "Bagian 4/6/7").
- Setiap teks ditulis lewat kunci bahasa (`data-i18n`) supaya mudah diterjemahkan ke `id.json` dan `en.json`.

---

## 10. Aksesibilitas

- Kontras teks minimal `4,5:1` (`3:1` untuk teks besar).
- Fokus keyboard (`:focus-visible`) selalu terlihat di semua elemen interaktif.
- Area sentuh minimal `44px × 44px`.
- Urutan heading benar (**satu `<h1>` per halaman**, tanpa melompati level heading).
- Elemen yang bisa diklik memakai `<button>` atau `<a>`, bukan `<div>`.
- Animasi menghormati `prefers-reduced-motion`.

---

## 11. Aturan Penulisan Kode CSS

- Satu berkas variabel (`src/styles/tokens.css`), satu berkas dasar (`src/styles/base.css`), satu berkas per komponen atau halaman.
- Penamaan kelas konsisten (BEM), misalnya `.card`, `.card__title`, `.card--featured`.
- **Mobile first:** gaya dasar untuk HP, lalu `@media (min-width: ...)` untuk layar lebih lebar.
- **Breakpoint:** `640px`, `1024px`.
- Jangan memakai `!important` dan jangan menulis warna atau jarak langsung di luar token.

---

## 12. Token Desain (CSS)

```css
:root {
  /* Warna */
  --color-sea: #0E6BA8;
  --color-sea-deep: #0A3D62;
  --color-sea-light: #BFE3F0;
  --color-aqua: #2FB5C9;
  --color-cream: #F6F1E7;
  --color-white: #FFFFFF;
  --color-text: #0B1F2E;
  --color-text-muted: #4A6275;
  --color-line: #D9E4EA;

  /* Latar berwarna (revisi 17 Des 2026) */
  --color-glow-sea: rgba(191, 227, 240, 0.95);
  --color-glow-aqua: rgba(47, 181, 201, 0.48);
  --color-glow-sun: rgba(255, 208, 112, 0.78);
  --color-glow-peach: rgba(255, 177, 143, 0.72);

  /* Font */
  --font-heading: "Sora", system-ui, sans-serif;
  --font-body: "Inter", system-ui, sans-serif;

  /* Jarak */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
  --space-24: 96px;

  /* Bentuk */
  --radius-sm: 12px;
  --radius-md: 20px;
  --radius-pill: 999px;
  --shadow-soft: 0 8px 24px rgba(10, 61, 98, 0.08);

  /* Gerak */
  --dur-fast: 150ms;
  --dur-base: 250ms;
  --dur-slow: 400ms;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);

  /* Kaca */
  --glass-bg: rgba(255, 255, 255, 0.55);
  --glass-border: rgba(255, 255, 255, 0.6);
  --glass-blur: blur(14px) saturate(140%);
  --glass-fallback: rgba(246, 241, 231, 0.96);
}
```

---

## 13. Hal yang Perlu Diputuskan

1. Apakah palet usulan di Bagian 2 disetujui atau ada warna yang ingin diganti?
2. Apakah Instrument Serif miring dipakai, atau cukup Sora dan Inter?
3. Logo atau inisial apa yang dipakai di navbar?

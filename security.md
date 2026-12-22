# Security Policy & Guidelines — Website Portofolio Jeki

**Pemilik:** Muhammad Faiz Al Zaki (Jeki) · **Versi:** 0.1 · **Tanggal:** 16 Desember 2026 · **Mengacu pada:** [prd.md](./prd.md), [techstack.md](./techstack.md), & skill `security-audit`

---

## 1. Ruang Lingkup & Threat Model

Website ini adalah **aplikasi statis murni** (tanpa backend, tanpa database, tanpa sistem login/session, dan tanpa penyimpanan form di server). Meski permukaan serangnya kecil, standar keamanan berikut wajib diterapkan sejak Bagian 0 agar situs aman dari injeksi skrip, clickjacking, kebocoran data, dan risiko supply-chain.

---

## 2. HTTP Security Headers (`vercel.json`)

Terapkan header keamanan berikut pada seluruh route (`/(.*)`) di `vercel.json`:

| Header | Nilai yang Direkomendasikan | Tujuan |
|---|---|---|
| `X-Content-Type-Options` | `nosniff` | Mencegah MIME-type sniffing |
| `X-Frame-Options` | `DENY` | Mencegah clickjacking melalui `<iframe>` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Membatasi kebocoran URL/referrer ke domain luar |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` | Menonaktifkan API browser sensitif yang tidak dipakai |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` | Memaksa koneksi HTTPS (aktif di production Vercel) |
| `Content-Security-Policy` | Lihat catatan CSP di bawah | Membatasi sumber skrip, style, font, dan gambar hanya dari origin sendiri |

### Panduan `Content-Security-Policy` (CSP)

- `default-src 'self';`
- `script-src 'self';` (hindari inline script `<script>...</script>` dan `unsafe-inline` / `unsafe-eval`; semua JS dimuat dari berkas modul eksternal yang di-bundle Vite)
- `style-src 'self';` (hindari inline style bila memungkinkan, atau batasi ketat)
- `font-src 'self';` (karena seluruh font `woff2` di-self-host)
- `img-src 'self' data:;`
- `connect-src 'self';` (untuk memuat `id.json` / `en.json` lokal)
- `frame-ancestors 'none';`
- `base-uri 'self';`
- `form-action 'self';`

> **Catatan:** Jika di masa depan (P2) menambahkan form pihak ketiga atau analytics, perbarui CSP hanya untuk domain spesifik tersebut—jangan pernah membuka wildcard `*`.

---

## 3. Keamanan Client-Side & DOM

1. **Anti-XSS pada i18n dan UI dinamis:**
   - Selalu gunakan `element.textContent` saat mengisi teks dari `id.json` / `en.json` melalui `data-i18n`.
   - **Dilarang** menggunakan `innerHTML`, `outerHTML`, atau `insertAdjacentHTML` untuk data dinamis atau string terjemahan.
2. **Penanganan `localStorage`:**
   - Hanya simpan preferensi bahasa (`"id"` atau `"en"`). Validasi nilainya dengan allowlist (`['id', 'en'].includes(val)`) sebelum dipakai untuk menentukan path fetch JSON atau atribut `<html lang>`.
3. **Link Eksternal:**
   - Setiap tautan keluar (GitHub, LinkedIn, demo project, WhatsApp `wa.me`) yang memakai `target="_blank"` **wajib** menyertakan `rel="noopener noreferrer"` untuk mencegah *tabnabbing*.
4. **Tanpa API Berbahaya:**
   - Dilarang memakai `eval()`, `new Function()`, atau eksekusi string dinamis.
5. **Validasi URL Prefetch:**
   - Skrip prefetch hanya boleh melakukan prefetch terhadap URL **same-origin** internal (`.html` di origin yang sama). Tolak URL eksternal atau skema `javascript:`.

---

## 4. Privasi & Perlindungan Data Pribadi

- **Tidak ada secret di repository:** jangan pernah menyimpan API key, token Vercel/GitHub, file `.env` sensitif, atau kredensial pribadi di dalam repo maupun kode client-side.
- **Data kontak publik:** hanya tampilkan email, link medsos, dan nomor WhatsApp bisnis/publik yang memang disetujui Jeki untuk ditampilkan ke recruiter/klien. Jangan mencantumkan alamat rumah lengkap, NIK, atau data sensitif lain (lihat juga aturan alamat di `design-taste-frontend`).
- **Download CV (P1):** pastikan file PDF CV yang ditaruh di `public/` sudah disensor dari data sensitif yang tidak ingin dipublikasikan secara bebas (misalnya alamat lengkap/tanda tangan basah).

---

## 5. Keamanan Supply-Chain & Dependensi

1. **Dependensi minimal:**
   - Runtime dependencies: **0** (nol library eksternal di produksi).
   - Dev dependencies: seminimal mungkin (cukup `vite` dan plugin resmi bila perlu).
2. **Lockfile wajib:** selalu commit `package-lock.json` (atau `pnpm-lock.yaml`) agar versi paket deterministik.
3. **Audit berkala:** jalankan `npm audit` sebelum deploy final (Bagian 9) dan pastikan tidak ada kerentanan `high`/`critical`.
4. **Tanpa CDN pihak ketiga:** seluruh font (`woff2`), ikon (`SVG`), dan aset gambar di-host langsung di proyek sendiri.

---

## 6. Kepatuhan Workflow Agent (`approval-first` & `security-audit`)

- **Approval First:** agent tidak boleh mengubah file, menginstal package, menjalankan command destruktif, mengubah konfigurasi sistem, atau melakukan push/deploy tanpa izin eksplisit dari user.
- **No Secret Exposure:** jangan mencetak isi credential, token, atau variabel environment sensitif ke log atau output chat.
- **No Security Bypass:** jangan menonaktifkan CSP, header keamanan, atau validasi hanya untuk mempermudah build atau tes.
- **Verifikasi jujur:** hanya laporkan hasil cek/audit yang benar-benar dijalankan dan diamati setelah perubahan terakhir.

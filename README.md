# Portofolio — Programmer & IT Professional

Website portofolio pribadi (HTML + CSS + JS murni, tanpa framework) dengan fitur
**download CV dalam format PDF ATS-friendly**.

## Struktur

```
MyPorto/
├── index.html      # Struktur halaman
├── css/style.css   # Seluruh styling (termasuk versi cetak CV)
├── js/main.js      # Konfigurasi profil, data CV, navigasi, generator PDF
└── README.md
```

## Cara Pakai

Buka `index.html` langsung di browser (double-click) — tidak perlu server.
Untuk deploy, upload ketiga folder/file ini ke hosting statik apa pun
(Netlify, Vercel, GitHub Pages, dsb).

## Edit Data Diri (PENTING)

Semua data pribadi ada di **satu tempat**: objek `PROFILE` di bagian atas
`js/main.js`. Ganti nilai berikut dengan data Anda:

```js
const PROFILE = {
  name: "Nama Lengkap Anda",
  title: "Programmer & IT Professional",
  email: "email.anda@contoh.com",
  phone: "+62 812-3456-7890",
  location: "Kudus, Jawa Tengah, Indonesia",
  linkedin: "linkedin.com/in/username-anda",
  github: "github.com/username-anda",
};
```

Nilai di objek ini otomatis tampil di website **dan** di PDF CV. Nama dan kontak
juga tertulis langsung di `index.html` (judul, deskripsi, dan isi awal halaman),
jadi perbarui keduanya bila data berubah.

Isi CV (ringkasan, keahlian, pengalaman, pendidikan, proyek) ada di objek `RESUME`
di bawahnya — dipakai untuk PDF dan versi cetak. Teks pengalaman, proyek, dan
keahlian yang tampil di website diedit langsung di `index.html`.

## Download CV (PDF ATS-Friendly)

Tombol **"Download CV"** bekerja dengan dua cara:

1. **Online** — library jsPDF (via CDN) membuat PDF langsung ter-download.
2. **Offline / CDN gagal** — otomatis fallback ke dialog cetak browser;
   pilih tujuan **"Save as PDF"**. Layout cetaknya sudah khusus ATS.

### Kenapa ATS-Friendly?

- PDF berisi **teks asli** (bukan hasil screenshot/gambar) sehingga bisa
  di-parsa sistem ATS (Applicant Tracking System).
- Layout **satu kolom**, font standar (Helvetica/Arial), tanpa tabel,
  tanpa gambar, tanpa grafik.
- Struktur section standar: Ringkasan Profesional → Keahlian →
  Pengalaman Profesional → Pendidikan → Proyek.
- Kontak ditulis sebagai teks biasa di bagian atas.

## Menambah Pendidikan/Sertifikasi (opsional)

Pendidikan untuk CV ada di array `education` pada objek `RESUME` di `js/main.js`;
yang tampil di website ada di bagian Pendidikan pada `index.html`. Untuk
sertifikasi, tambahkan array baru lalu render di `buildPdfDoc()` dan
`buildPrintResume()`.

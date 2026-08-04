# Project Status

## Selesai

- Fondasi Next.js App Router + TypeScript + Tailwind CSS
- Landing page modern dan mobile-first
- Paket Tuton Lengkap, Diskusi satuan, Tugas satuan, KARIL, dan Metode Penelitian
- Form konsultasi yang menyusun pesan WhatsApp tanpa backend
- Sticky CTA WhatsApp pada mobile
- Program studi, statistik, FAQ, kebijakan popup, dan footer
- Testimoni nilai dengan filter program studi, semester, dan periode
- Tab bukti KARIL, Metode Penelitian, dan chat pelanggan
- Preview PDF berbasis canvas dengan watermark nomor WhatsApp
- Halaman artikel aktif menggunakan MDX
- Metadata, Open Graph, JSON-LD, sitemap, robots, dan health endpoint
- PM2 standalone config dan workflow GitHub Actions
- Dokumentasi OpenLiteSpeed dan VPS

## Placeholder yang perlu diganti

- Data testimoni nilai MDX pada `content/testimoni-nilai/`
- Bukti KARIL, Metode Penelitian, dan chat pada `public/testimonials/`
- PDF contoh asli pada `public/previews/`
- Artikel aktif pada `content/artikel/`

Seluruh identitas pelanggan harus disamarkan sebelum dipublikasikan.

## Manual berikutnya

1. Buat repository private `caraka20/solusi-kuliah-ut`.
2. Push branch `main` dari proyek ini.
3. Tambahkan GitHub Actions secrets VPS.
4. Clone repository ke `/var/www/jasatugas.mhsut.com`.
5. Atur OpenLiteSpeed reverse proxy ke `127.0.0.1:3010`.
6. Arahkan DNS `jasatugas.mhsut.com` ke VPS.


## Revisi UI/UX mobile

- Menambahkan menu Beranda dan route `/beranda`
- Menambahkan sticky section navigation seperti pola landing page program modern
- Menghilangkan overflow horizontal pada viewport mobile
- Menyeragamkan tinggi, spacing, dan struktur card
- Menambahkan section cocok untuk siapa dan alur satu semester
- Menghapus teks teknis backend dari area yang dibaca pengunjung
- Menyederhanakan preview PDF dan testimoni
- Mengubah workflow deployment agar menggunakan npm

## Revisi sistem testimoni nilai MDX-only

- Testimoni nilai dibaca dari satu file MDX per program studi di `content/testimoni-nilai/`.
- Tidak membutuhkan gambar atau screenshot.
- Setiap entri semester/periode di dalam file dirender menjadi layar nilai bergaya aplikasi dengan header biru, daftar mata kuliah, pill nilai, dan ikon panah.
- Seluruh mata kuliah tampil lengkap tanpa ringkasan “mata kuliah lainnya”.
- Contoh S1 Manajemen Semester 1 periode 2026.1 sudah tersedia.
- Tersedia generator program melalui `npm run testimonial:new` dan penambah entri melalui `npm run testimonial:add`.
- Dokumentasi: `docs/ADDING_GRADE_TESTIMONIALS.md`.

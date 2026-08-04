# Solusi Kuliah UT

Website statis berbasis Next.js untuk `jasatugas.mhsut.com`. Seluruh konsultasi diarahkan ke WhatsApp, tanpa database dan tanpa backend transaksi.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS
- MDX melalui `next-mdx-remote`
- PDF.js canvas viewer
- Data lokal TypeScript
- PM2 + OpenLiteSpeed
- GitHub Actions auto-deploy

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Menambah artikel MDX

Tambahkan file baru ke `content/artikel/`.

```mdx
---
title: "Panduan Diskusi Tuton Manajemen Sesi 1"
slug: "diskusi-tuton-manajemen-sesi-1"
course: "Manajemen"
session: "Sesi 1"
kind: "Diskusi Tuton"
summary: "Panduan memahami topik dan menyusun kerangka pembahasan."
publishedAt: "2026-07-28"
active: true
---

# Judul artikel

Isi artikel...

<ArticleCTA service="Diskusi Tuton" />
```

Saat sesi selesai, ubah `active: false` agar artikel hilang dari daftar dan sitemap tanpa membuat struktur kode berantakan.

## Menambah testimoni

1. Simpan gambar yang sudah disamarkan di `public/testimonials/`.
2. Tambahkan satu objek pada `src/data/testimonials.ts`.
3. Push ke `main`.

## Contoh PDF

Ganti file di `public/previews/`. Viewer merender PDF ke canvas, menyembunyikan text layer, menonaktifkan klik kanan, dan menampilkan watermark. Tidak ada perlindungan web yang 100% mencegah screenshot.

## GitHub Actions secrets

Tambahkan secrets berikut pada repository:

- `VPS_HOST`
- `VPS_USERNAME`
- `VPS_PORT`
- `VPS_SSH_KEY`

## Persiapan VPS

```bash
sudo mkdir -p /var/www/jasatugas.mhsut.com
sudo chown -R $USER:$USER /var/www/jasatugas.mhsut.com
cd /var/www/jasatugas.mhsut.com
git clone git@github.com:caraka20/solusi-kuliah-ut.git .
npm install
npm run build
sudo npm install -g pm2
cp -r public .next/standalone/
mkdir -p .next/standalone/.next
cp -r .next/static .next/standalone/.next/
pm2 start ecosystem.config.cjs --env production
pm2 save
pm2 startup
```

Untuk repository privat, pasang deploy key read-only pada repository dan simpan private key-nya di VPS.

## OpenLiteSpeed

Buat virtual host `jasatugas.mhsut.com`, lalu tambahkan external app tipe Web Server:

- Address: `127.0.0.1:3010`
- Max Connections: `100`
- Initial Request Timeout: `60`
- Retry Timeout: `0`

Tambahkan proxy context `/` menuju external app tersebut. Setelah itu restart OpenLiteSpeed dan aktifkan SSL melalui panel/Cloudflare.

## Catatan integritas akademik

Konten dan layanan pada proyek ini diposisikan sebagai pendampingan, review, penyuntingan, dan bahan belajar. Mahasiswa tetap bertanggung jawab memahami, menyesuaikan, mengikuti TUWEB, mengisi kehadiran, dan mengumpulkan tugas sendiri.

## Testimoni nilai berbasis MDX

Satu file MDX digunakan untuk satu program studi. Contohnya, seluruh testimoni S1 Manajemen dari berbagai semester dan periode disimpan di `content/testimoni-nilai/manajemen.mdx`.

Membuat file program studi baru:

```bash
npm run testimonial:new -- \
  --slug akuntansi \
  --program "S1 Akuntansi"
```

Menambahkan testimoni semester/periode ke file tersebut:

```bash
npm run testimonial:add -- \
  --slug akuntansi \
  --semester 2 \
  --period 2026.1
```

Setelah template ditambahkan, isi seluruh daftar `subjects` lalu ubah `published: false` menjadi `published: true`. Semua mata kuliah ditampilkan penuh tanpa gambar, screenshot, ringkasan, atau tulisan “mata kuliah lainnya”. Panduan lengkap tersedia di `docs/ADDING_GRADE_TESTIMONIALS.md`.

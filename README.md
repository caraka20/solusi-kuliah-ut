# Solusi Kuliah UT

Website statis berbasis Next.js untuk `jasatugas.mhsut.com`. Seluruh konsultasi diarahkan ke WhatsApp, tanpa backend transaksi. Testimoni yang diunggah admin disimpan di SQLite.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS
- MDX melalui `next-mdx-remote`
- Three.js + React Three Fiber (papan sesi 3D di hero)
- Motion (animasi)
- PDF.js canvas viewer
- Data lokal TypeScript
- PM2 + OpenLiteSpeed
- Deploy otomatis: GitHub Actions memeriksa, VPS memasang

## Menjalankan secara lokal

```bash
npm ci
npm run dev
```

Di Windows tanpa Visual Studio, pakai `npm ci --ignore-scripts`. `better-sqlite3` sudah membawa berkas siap pakai.

Build produksi tidak bisa dijalankan dari drive berformat exFAT.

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

- Chat dan nilai UAS: unggah lewat halaman `/admin`.
- Contoh tampilan nilai: lihat `docs/ADDING_GRADE_TESTIMONIALS.md`.

## Contoh PDF

Ganti file di `public/previews/`. Viewer merender PDF ke canvas, menyembunyikan text layer, menonaktifkan klik kanan, dan menampilkan watermark. Tidak ada perlindungan web yang 100% mencegah screenshot.

## Deploy otomatis

1. Push ke `main` menjalankan pemeriksaan di GitHub Actions (typecheck, lint, build).
2. VPS mengecek `main` setiap 2 menit lewat `jasatugas-update.timer`. Setelah pemeriksaan lolos, VPS membangun versi baru di folder terpisah, mencadangkan database testimoni, lalu menukar versi. Bila pengecekan gagal, versi lama dikembalikan.

GitHub tidak masuk ke VPS, jadi tidak perlu secrets SSH. File sumbernya ada di `scripts/vps/`. Setelah mengubahnya, pasang ulang di VPS:

```bash
cd /var/www/jasatugas.mhsut.com
install -m 755 scripts/vps/jasatugas-update.sh /usr/local/sbin/jasatugas-update
install -m 644 scripts/vps/jasatugas-update.service scripts/vps/jasatugas-update.timer /etc/systemd/system/
systemctl daemon-reload && systemctl enable --now jasatugas-update.timer
```

Lihat catatannya dengan `journalctl -u jasatugas-update`.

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

# Menambah Testimoni Nilai melalui MDX

Testimoni nilai dibuat sepenuhnya dari data MDX. Komponen website merender header biru, daftar mata kuliah, nilai berbentuk pill, dan ikon panah secara otomatis.

## Konsep penyimpanan

Satu file MDX mewakili satu program studi:

```text
content/testimoni-nilai/manajemen.mdx
content/testimoni-nilai/akuntansi.mdx
content/testimoni-nilai/hukum.mdx
```

Setiap file dapat berisi banyak semester dan banyak periode akademik.

## 1. Membuat file program studi baru

```bash
npm run testimonial:new -- \
  --slug akuntansi \
  --program "S1 Akuntansi"
```

File yang dibuat:

```text
content/testimoni-nilai/akuntansi.mdx
```

Isi awalnya:

```yaml
---
id: "akuntansi"
program: "S1 Akuntansi"
published: true
entries: []
---
```

## 2. Menambahkan satu testimoni semester dan periode

```bash
npm run testimonial:add -- \
  --slug akuntansi \
  --semester 2 \
  --period 2026.1
```

Perintah ini menambahkan template baru ke `akuntansi.mdx` dengan `published: false` agar data yang belum selesai tidak muncul di website.

## 3. Mengisi semua mata kuliah dan nilai

```yaml
---
id: "akuntansi"
program: "S1 Akuntansi"
published: true
entries:
  - period: "2026.1"
    semester: 1
    published: true
    subjects:
      - name: "Pengantar Akuntansi"
        code: "101"
        grade: 94
      - name: "Bahasa Inggris"
        code: "112"
        grade: 91
      - name: "Pendidikan Agama Islam"
        code: "118"
        grade: 97

  - period: "2025.2"
    semester: 2
    published: true
    subjects:
      - name: "Akuntansi Keuangan Menengah I"
        code: "201"
        grade: 92
      - name: "Statistika Ekonomi"
        code: "204"
        grade: 89
---
```

## Menyembunyikan data

Menyembunyikan seluruh program studi:

```yaml
published: false
```

Menyembunyikan satu semester/periode saja:

```yaml
entries:
  - period: "2026.1"
    semester: 1
    published: false
```

## Aturan data

- `semester` harus angka 1 sampai 8.
- `period` menggunakan format `2026.1` atau `2026.2`.
- `grade` harus berada pada rentang 0 sampai 100.
- Satu file tidak boleh memiliki kombinasi semester dan periode yang sama dua kali.
- Mata kuliah agama ditulis `Pendidikan Agama Islam` bila memang itu mata kuliah yang diambil.
- `code` boleh dihapus jika tidak ingin menampilkan kode pendek.

Tidak perlu gambar, screenshot, atau komponen tambahan. Seluruh isi `subjects` akan ditampilkan penuh.

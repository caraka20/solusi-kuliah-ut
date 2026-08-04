# Testimoni Nilai Berbasis MDX

Satu file MDX digunakan untuk satu program studi.

Contoh:

```text
content/testimoni-nilai/manajemen.mdx
content/testimoni-nilai/akuntansi.mdx
content/testimoni-nilai/hukum.mdx
```

Di dalam satu file terdapat seluruh testimoni nilai program studi tersebut berdasarkan semester dan periode akademik.

## Cara menambah program studi baru

Jalankan:

```bash
npm run testimonial:new -- \
  --slug akuntansi \
  --program "S1 Akuntansi"
```

Perintah tersebut membuat:

```text
content/testimoni-nilai/akuntansi.mdx
```

## Cara menambah semester atau periode baru

Jalankan:

```bash
npm run testimonial:add -- \
  --slug akuntansi \
  --semester 2 \
  --period 2026.1
```

Setelah itu, buka file `akuntansi.mdx`, isi seluruh mata kuliah dan nilai, lalu ubah:

```yaml
published: false
```

menjadi:

```yaml
published: true
```

## Struktur file

```yaml
---
id: "manajemen"
program: "S1 Manajemen"
published: true
entries:
  - period: "2026.1"
    semester: 1
    published: true
    subjects:
      - name: "Organisasi"
        code: "101"
        grade: 96
      - name: "Pendidikan Agama Islam"
        code: "118"
        grade: 99

  - period: "2025.2"
    semester: 2
    published: true
    subjects:
      - name: "Matematika Ekonomi"
        code: "201"
        grade: 91
---
```

## Keterangan

- `id`: slug unik program studi.
- `program`: nama program studi yang tampil pada filter dan kartu.
- `published` tingkat file: `false` menyembunyikan seluruh program studi.
- `entries`: daftar testimoni berdasarkan periode dan semester.
- `period`: periode akademik, misalnya `2026.1`.
- `semester`: angka 1 sampai 8.
- `published` tingkat entry: `false` menyembunyikan satu semester/periode saja.
- `subjects`: seluruh mata kuliah yang tampil pada layar nilai.
- `name`: nama mata kuliah.
- `code`: kode pendek yang tampil di samping nama. Boleh dihapus.
- `grade`: nilai 0 sampai 100.

File yang namanya diawali `_` tidak dibaca oleh website.

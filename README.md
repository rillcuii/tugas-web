# Halaman Profil dan API Jadwal Kuliah

Proyek tugas Perancangan dan Pemrograman Web. Frontend halaman profil menggunakan HTML semantik, CSS eksternal, React, dan JavaScript. Backend menggunakan NestJS untuk REST API jadwal kuliah, dengan PostgreSQL sebagai database dan Prisma ORM versi 5.

## Struktur proyek

```text
tugas/
├── profile.html
├── profile.css
├── profil-api/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   └── src/
└── README.md
```

## Persiapan

- Node.js dan npm
- PostgreSQL yang sedang berjalan
- Python untuk server statis sederhana, atau ekstensi Live Server di VS Code

Buat database bernama `profil_db` di PostgreSQL, lalu siapkan konfigurasi backend:

```powershell
cd "D:\Kuliah Telkom University\SEMESTER 5\PPW\PRAKTEK\tugas\profil-api"
Copy-Item .env.example .env
```

Edit `profil-api/.env` dan isi `DATABASE_URL` dengan username, password, host, port, dan nama database PostgreSQL lokalmu. Jangan membagikan atau meng-commit file `.env`.

## Menjalankan aplikasi

### 1. Jalankan backend

Buka terminal dari folder `profil-api`:

```bash
npm install
npm run prisma:generate
npm run start:dev
```

Migrasi awal sudah tersedia di `profil-api/prisma/migrations/`. Untuk membuat atau menerapkan migrasi Prisma:

```bash
npm run prisma:migrate -- --name init
```

API berjalan di `http://localhost:3000`. Dokumentasi Swagger tersedia di `http://localhost:3000/api-docs`.

### 2. Jalankan frontend

Biarkan backend tetap berjalan. Buka terminal kedua dari folder root proyek (`tugas`):

```bash
python -m http.server 5500
```

Buka `http://localhost:5500/profile.html` di browser. Alternatifnya, buka `profile.html` dengan ekstensi Live Server di VS Code. Frontend mengambil data jadwal dari NestJS API; backend perlu berjalan agar jadwal tampil.

### Endpoint jadwal

- `GET /api/jadwal?page=1&limit=10` - daftar jadwal dengan pagination.
- `GET /api/jadwal/:hari` - jadwal berdasarkan hari.
- `POST /api/jadwal` - menyimpan jadwal baru. Field `hari`, `mataKuliah`, dan `jam` wajib diisi.

Contoh body POST:

```json
{
  "hari": "Senin",
  "mataKuliah": "Pemrograman Web",
  "jam": "08.00"
}
```

Pasangan `hari` dan `jam` harus unik. Prisma Studio dapat dijalankan dari terminal backend:

```bash
npm run prisma:studio
```

## Checklist tugas

- [x] HTML semantik dan CSS eksternal untuk halaman profil.
- [x] JavaScript untuk tombol tampil/sembunyikan jadwal dan validasi form.
- [x] Komponen React menggunakan props dan daftar dirender dengan `.map()`.
- [x] Data jadwal dimuat secara asynchronous; implementasi sekarang mengambilnya dari API NestJS, yang menyimpan data melalui Prisma ke PostgreSQL.
- [x] NestJS API tersusun dengan module, controller, service, dan DTO.
- [x] PostgreSQL disiapkan untuk database proyek.
- [x] Model `Jadwal` dibuat dalam Prisma schema dengan tipe data dan constraint unik hari-jam.
- [x] Migrasi Prisma dan Prisma Client tersedia/digenerasikan.
- [x] Service jadwal membaca dan menulis melalui Prisma, bukan array di memori.
- [x] `GET /api/jadwal` mendukung parameter `page` dan `limit`.
- [x] Prisma Studio dapat digunakan untuk memeriksa data yang tersimpan.

## Pemeriksaan

Dari folder `profil-api`, jalankan:

```bash
npm run build
npm test
npm run lint
```

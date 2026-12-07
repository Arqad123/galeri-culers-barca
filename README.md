# Cules Not Decul

Aplikasi arsip milik fans FC Barcelona untuk mengunggah foto nobar dan laporan pertandingan ke **Cloud Object Storage** S3 (RustFS). Halaman depan juga memuat rekap El Cl&aacute;sico, karena fakta perlu diarsipkan.


## Login
Akun awal: **admin / admin123** (bisa membuka Panel Admin) dan **user / user123**.
Data pengguna dan log aktivitas disimpan di `DATA_DIR/db.json`. Panel Admin menampilkan aktivitas secara langsung (real-time).

## Logo
Taruh file logo klub dengan nama `public/logo.png`. Jika file tidak ada, aplikasi memakai lambang komunitas bawaan.

## Kebutuhan
- Node.js 20 atau lebih baru
- Object Storage S3 (RustFS) dengan bucket **arsip-culers**

## Konfigurasi
Semua pengaturan ada di file `.env`.

## Menjalankan tanpa Docker
```
npm install
npm start
```
Aplikasi berjalan di port **8090**. Endpoint cek kesehatan: `/health`.

## Tugas
Repository ini **belum memiliki Dockerfile** dan **konfigurasinya belum benar**.
Perbaiki konfigurasi, tulis Dockerfile, lalu jalankan aplikasi sebagai container.

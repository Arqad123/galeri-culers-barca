# Penya Culers Makassar

Aplikasi arsip milik fans FC Barcelona untuk mengunggah foto nobar dan laporan pertandingan ke **Cloud Object Storage** S3 (RustFS). Halaman depan juga memuat rekap El Cl&aacute;sico, karena fakta perlu diarsipkan.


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

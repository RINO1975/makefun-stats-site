# DataNusa — Statistik Indonesia

DataNusa adalah situs statistik nasional Indonesia berbahasa Indonesia dengan grafik SVG, penjelasan konteks, tabel provinsi yang bisa dicari dan diurutkan, serta kalkulator pengeluaran. Penduduk, ekonomi, kemiskinan, ketenagakerjaan, dan kesejahteraan dapat dijelajahi dari navigasi utama. Seluruh data dan aset tersimpan lokal, tanpa pustaka grafik, font eksternal, atau permintaan jaringan untuk data.

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/RINO1975/makefun-stats-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/RINO1975/makefun-stats-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

## Menjalankan

Jalankan `node serve.ts` menggunakan Node 22.18 atau lebih baru, lalu buka http://localhost:8080. Untuk port lain, gunakan `node serve.ts --port 18739`. Tidak ada instalasi dependensi atau proses build. Server menyajikan `app/` sebagai akar situs.

## Halaman

- `#/` — Beranda: indikator utama, tren penduduk, PDB per kapita, dan sorotan.
- `#/penduduk` — Penduduk: titik tahun interaktif, generasi, persebaran, dan provinsi ekstrem.
- `#/ekonomi` — Ekonomi: PDB, pertumbuhan, dan peralihan satuan PDB per kapita.
- `#/kemiskinan` — Kemiskinan: tren, kebutuhan dasar, dan kalkulator garis kemiskinan.
- `#/kerja` — Ketenagakerjaan: indikator, komposisi pekerja, pencarian dan sortir TPT provinsi.
- `#/konsumsi` — Konsumsi & Kesejahteraan: komponen pengeluaran, kesehatan, upah, dan kalkulator keluarga.
- `#/sumber` — Sumber & Metodologi: rujukan, cakupan, dan batas interpretasi.

## Data rujukan

BPS SUPAS 2025; Susenas Maret & September 2025 (serta Maret & September 2024 untuk tren kemiskinan); Sakernas Agustus 2025 dan Agustus 2024; Berita Resmi Statistik BPS 2024 & 2025; Profil Statistik Kesehatan 2025; UMP DKI Jakarta 2025. Persentase kemiskinan dan pengangguran disalin sesuai angka rilis, tidak dihitung ulang dari headcount. `app/data.js` adalah satu-satunya sumber nilai statistik. Kalkulator menyimpan hanya input di localStorage perangkat pengguna.

## Paket dan gambar

`MAKEFUN_OUTPUT_DIR=out node main.ts` menyalin situs dan tangkapan layar ke `out/`, lalu membuat `dossier.json` menggunakan vendor kit yang tidak diubah. `shots.json` mencatat pose tangkapan layar. Parameter `?shot=cover`, `?shot=penduduk`, `?shot=ekonomi`, dan `?shot=phone` mengatur rute dan keadaan awal secara deterministik.

Desain, identitas DataNusa, tulisan, dan kode aplikasi ini orisinal; bukan salinan situs lain. DataNusa adalah publikasi mandiri, bukan situs resmi BPS. Lisensi MIT.

Grafik penduduk dapat dipilih dengan klik, Enter, atau spasi. Kalkulator menerima angka tanpa pemisah ribuan, memperbarui hasil langsung, dan menjelaskan perbedaan pengeluaran individu dengan total rumah tangga. Daftar TPT memuat hanya provinsi yang tersedia dalam data rujukan, bukan seluruh provinsi.

# Apakah pembayarannya sudah benar? Apakah sisanya nol?

[🌱 Tempat kompos · Menunggu tinjauan pemilik kebun](../../compost/README.md) · [🟠 D · Hanya kasus terpilih](../../compost/inbox/2026-12-31/review.md#d)

[📚 Panduan membaca](guide.md) · [English](../../research/conditions/recount.md) · [🌐 15](../README.md)

**🟡 Periksa kembali contoh berikut** · [繁體中文](../../research/conditions/重算.md) · [Kajian utama](study.md) · [Sumber](catalog.md)

Cicilan sebesar 5 sudah diterima dari total 10 yang dijanjikan. Jumlah cicilan dan penerimanya sudah benar. Masih ada 5 yang belum dibayar. Pertanyaan mana yang sedang dijawab oleh pemeriksa?

## Tutupi semua kolom kecuali satu

Dalam [delapan contoh sederhana](../../research/conditions/eight.csv), tutupi semua kolom kecuali kolom kasus dan transaksi. Di tiap kasus, tandai label transaksi yang muncul lebih dari sekali, meski kedua barisnya merujuk pada transfer berbeda. Buka kembali seluruh tabel sebelum menilai jalan pintas ini. Setiap kasus berdiri sendiri dan memakai satu jaringan serta satu satuan. Kedua alokasi di S1 sudah mendapat izin. Jika jumlah pada bukti penerimaan tercantum dua kali, keduanya merujuk pada transfer yang sama bila transaksi dan posisi transfer di dalamnya sama.

| Contoh | Apa yang terjadi? | Label berulang? |
| --- | --- | --- |
| S1 | Satu penerima, pembagian 30 menjadi 10 dan 20 sudah disetujui | Ya |
| S2 | Dua transfer dalam satu transaksi | Ya |
| S3 | Dua pembayaran terpisah | Tidak |
| S4 | Baru 5 dari 10 yang diterima | Tidak |
| S5 | Kedua buku besar masing-masing mengalokasikan seluruh 30 | Ya |
| S6 | Alokasi 5 yang sama tercatat dua kali | Ya |
| S7 | Penerima tertukar pada dua label berbeda | Tidak |
| S8 | Sumber dana keliru | Tidak |

| Pertanyaan yang diajukan | Peringatan keliru pada kasus yang bisa diterima | Kasus yang luput dari pemeriksaan padahal perlu ditinjau |
| --- | ---: | ---: |
| S1–S8 · Apakah cicilan ini dicatat dengan benar? | 2/4 | 2/4 |
| Catatan yang sama · Apakah bagian ini masih perlu ditinjau, termasuk karena jumlah yang dibayarkan kurang? | 2/3 | 3/5 |
| [Kasus A–V terdahulu](../../governance/bounties/examples/matches.csv) · Gunakan penanda kecocokan yang sudah ada | 3/7 | 8/15 |

Di antara dua baris pertama, hanya S4 yang berpindah kategori. Dalam [pengujian terdahulu](../../research/outcomes/ledger.test.ts), bagian yang belum lunas pada kasus L masih dianggap terbuka. Di D, penerima tertukar dalam satu label. Di S7, pertukaran terjadi pada dua label. T lolos pemeriksaan kecocokan, tetapi masih ada 20 pada satu bukti penerimaan yang belum dialokasikan. Periksa sisa itu secara terpisah. Contoh ini sengaja dipilih. Proporsinya tidak bisa digunakan untuk memperkirakan tingkat kesalahan dalam praktik.

## Apa yang bisa dibuktikan dengan angka ini?

| Pemeriksaan | Hasil | Batas kesimpulan |
| --- | --- | --- |
| Tiga pengujian pada 100 petak yang sama. Dalam setiap pengujian, 95 petak lolos. | Sebanyak 85 hingga 95 petak lolos ketiga pengujian. Paling banyak 15 petak berbeda gagal dalam setidaknya satu pengujian. | Daftar petak yang gagal membantu membedakan berbagai kemungkinan itu. |
| [Perjanjian 1957, pasal 148(2)](https://eur-lex.europa.eu/legal-content/FR/TXT/PDF/?uri=CELEX%3A11957E%2FTXT#page=126) | Dengan bobot 2, 4, 4, 4, 1, 2 dan ambang 12, suara anggota dengan bobot satu menjadi penentu dalam 0 dari 720 urutan pemungutan suara. Jika dukungan empat anggota juga disyaratkan, angkanya menjadi 12 dari 720. | Aturan pemungutan suara ini berlaku pada masa itu. |
| [India, tabel 6](https://jaljeevanmission.gov.in/sites/default/files/2025-12/FHTC_National%20Report%202024.pdf#page=54) | Semua 35 nilai minimum yang dilaporkan cocok. Nilai terendah ada pada keteraturan di 6 baris, kualitas di 19 baris, dan kuantitas di 10 baris. Di setiap baris, hanya satu indikator yang nilainya paling rendah. | Hitungan ini mencakup baris tingkat nasional. [Hasil pengukuran](https://jaljeevanmission.gov.in/sites/default/files/2025-12/FHTC_National%20Report%202024.pdf#page=52) tidak menunjukkan rumah tangga mana yang memenuhi ketiga syarat sekaligus. |
| [Optimism, 303 usulan](https://raw.githubusercontent.com/ethereum-optimism/Retro-Funding/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json) | Di antara usulan tanpa kaitan dengan paket, 37 mendapat nilai positif dan 210 mendapat nol. Di antara yang punya kaitan, 46 mendapat nilai positif dan 10 mendapat nol. Jumlahnya 500 000,04, sementara [anggarannya 500 000](https://raw.githubusercontent.com/ethereum-optimism/Retro-Funding/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml). | Tidak ada bukti penerimaan. Penyebab selisih 0,04 belum diketahui. |
| [Label sayembara](https://raw.githubusercontent.com/SAILResearch/wip-18-jiayuan-bountysource-SupportMaterials/c212ea43e2f1c3629b1b9976c74a0d8f5022f27d/data/bountysource_issue.csv) | 1 508 + 1 308 = 2 816 ID berbeda. Tambahkan [692 dari gambar 4](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=6) untuk mendapatkan 3 508. | [Tabel 2](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=5) mencantumkan 3 509. Selisih itu saja tidak menunjukkan penyebabnya ataupun ID mana yang hilang. |

<details>
<summary>Ulangi perhitungannya</summary>

Jalankan perintah dengan Bun dari direktori utama repositori. Perintah pertama menggunakan contoh lokal. Perintah kedua memeriksa apakah salinan kedua berkas Optimism dan tabel issue sesuai dengan versi yang telah ditentukan sebelum membacanya sebagai data. Perintah ini tidak menjalankan kode yang diunduh.

```sh
bun test ./research/conditions ./research/outcomes/ledger.test.ts
bun run research/conditions/recount.ts --fetch
```

Untuk memeriksa tabel air, simpan laporan nasional dari tautan tersebut sebagai `report.pdf` dan gunakan pembaca teks Poppler. Buka halaman 54 di PDF, yaitu halaman 38 pada versi cetak. [Program pembaca](../../research/conditions/recount.ts) memeriksa empat kolom angka sesuai urutan aslinya. Jika tata letaknya berbeda, periksa sumbernya.

```sh
pdftotext -f 54 -l 54 -layout report.pdf - | bun run research/conditions/recount.ts --table6
```

</details>

❓ Dalam situasi apa lagi sebuah langkah sudah benar, tetapi janji awal belum sepenuhnya terpenuhi?

## Periksa bukti penerimaan sebelum menyimpulkan bahwa sisanya belum dibayar

🟡 Dalam kedua contoh, jumlah yang dijanjikan 10 dan yang dialokasikan di buku besar 5. Bandingkan dengan lembar kedua.

| Jumlah yang penerimaannya sudah dikonfirmasi | Jumlah yang dijanjikan dikurangi alokasi | Jumlah yang diterima dikurangi alokasi |
| ---: | ---: | ---: |
| 5 | 5 | 0 |
| 10 | 5 | 5 |

Buku besar menunjukkan selisih yang sama pada kedua contoh. Pada contoh kedua, jika kita mengirim 5 lagi, jumlah yang diterima menjadi 15. Tanyakan dulu untuk klaim mana sisa 5 itu boleh digunakan. Catatan yang baru mencakup sebagian jumlahnya belum cukup untuk menentukan berapa yang harus dikirim.

[Lembar kedua](../../research/conditions/receipts.csv) mencantumkan transfer, status konfirmasi, dan penggunaan yang diizinkan untuk masing-masing dari delapan contoh. [Pengujian](../../research/conditions/receipts.test.ts) membandingkan kedua lembar, lalu mengubah satu fakta. Di S6, jika kedua baris yang identik dihitung, sisa di kedua sisi menjadi nol, tetapi peringatan pencatatan ganda tetap muncul. Jika hanya satu baris yang dihitung, tersisa 5 di masing-masing sisi. Kedua cara membaca catatan ini masih menyisakan pertanyaan yang perlu ditinjau. Keduanya tidak memberi izin untuk membayar.

Dalam perbandingan terpisah atas kasus A–V terdahulu, G dan O belum bisa diputuskan karena konfirmasi atau bukti penerimaannya tidak tersedia. Jika L dianggap sebagai cicilan yang bisa diterima, jalan pintas yang sama memunculkan 3 peringatan keliru dari 8 kasus yang bisa diterima dan melewatkan 5 dari 12 kasus yang perlu ditinjau. Kedua tabel di sini fiktif dan dibuat oleh orang yang sama. Jika satu baris dihapus dari keduanya, baris itu bisa luput sama sekali. Dalam pemeriksaan nyata, catatan jumlah yang masuk perlu berasal dari sumber lain dengan cakupan yang sama.

[Periksa satu kolom lagi.](compare.md) Bisakah satu issue yang hilang menjelaskan kedua angka total itu? Bisakah daftar berbeda menghasilkan tampilan yang sama? Apakah rumah tangga yang sama memenuhi semua syarat?

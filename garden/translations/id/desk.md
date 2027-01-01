# Dua latihan dengan kertas dan pensil

[📚 Panduan membaca](guide.md) · [English](../../research/outcomes/desk.md) · [🌐 15](../README.md)

↪ [Bisakah satu halaman yang hilang mengubah jawabannya?](missing.md) · [Kebun buah lain, satu frasa pendek](other.md)

🟡 Contoh rekaan · [繁體中文](../../research/outcomes/核對兩張紙.md) · [Tinggalkan catatan](note.md)

## 1. Tutupi daftar B

Dari [12 buah](harvest.md), bagian orang yang membawakan air adalah 4 buah. Dalam daftar A tidak ada catatan kartu untuk orang itu. Belum ada yang memeriksa daftar B. **Bolehkah 4 buah itu langsung masuk ke sumber daya bersama?**

<details>
<summary>Buka daftar B</summary>

| Isi daftar B pada hari yang sama | Yang bisa kita simpulkan |
| --- | --- |
| Ada kartu yang cocok dan masih berlaku | Kartu itu luput dari daftar A. |
| Tidak ada entri | Orang ini tidak tercatat di kedua daftar. Mungkinkah ada daftar ketiga? |
| Tidak ada jawaban | Kita masih hanya punya daftar A. |

Seandainya A dan B lengkap, mutakhir, dan merupakan satu-satunya sumber, ketiadaan entri di keduanya cukup untuk memastikan orang itu tidak memiliki kartu pada hari tersebut. Tanpa jaminan ini, sisihkan dulu 4 buah itu dalam latihan ini. Jika sudah dipastikan bahwa orang itu tidak punya kartu, draf mengalokasikan 4 buah itu untuk kepentingan bersama. Dari catatan ini kita tidak tahu apakah orang itu ingin tetap anonim.

❓ Siapa yang bisa memastikan cakupan kedua daftar itu dan tanggal berlakunya tanpa membuka data pribadi?

</details>

## 2. Tukar dua nama

Dalam [contoh buku besar](ledger.md), jumlah yang dijanjikan masing-masing 30 dan 100. Pembayaran yang tercatat adalah 30 dan 70. Bayangkan kita hanya menukar nama penerima pada kedua pembayaran itu. Biarkan kartunya tetap di tempat semula. **Siapa yang masih berhak menerima kekurangannya?**

<details>
<summary>Bandingkan dua cara membaca catatan</summary>

| Dasar perbandingan | Penemu masalah | Orang yang memperbaiki peta |
| --- | --- | --- |
| Kartu dan bagian yang dijanjikan | Pas | Kurang 30 |
| Nama yang tertukar | Lebih 40 | Kurang 70 |

Dengan kedua cara itu, jumlah pembayaran yang tercatat tetap kurang 30 dari jumlah yang dijanjikan. Nama penerima tidak cocok dengan nomor kartu. Mintalah konfirmasi dari sumber independen sebelum memilih catatan yang dapat dipercaya.

Dalam [buku kerja 0.2](../../governance/developer-rewards/伊甸園項目帳本.xlsx), bandingkan `F29` dan `F31` dengan `X29` dan `X31`. Rumus memeriksa apakah kolom nama terisi dan kartu sesuai dengan bagian yang dijanjikan. Jika hanya kartunya yang ditukar, pemeriksaan itu gagal. Kami membaca rumus dan menyimulasikan pertukaran dalam memori komputer. Kami tidak menjalankan Excel atau memindahkan uang.

</details>

[Contoh kartu](../../research/outcomes/harvest.test.ts) · [Pemeriksaan buku kerja](../../research/outcomes/workbook.test.ts) · [Cara membandingkan bukti pembayaran](receipts.md)

[Pengantar W3C](https://www.w3.org/TR/owl2-primer/) menjelaskan mengapa sesuatu yang tidak tercatat bisa saja benar. [Model kredensial](https://www.w3.org/TR/vc-data-model-2.0/) membedakan pemeriksaan kredensial dari pemeriksaan kebenaran isinya. [Spesifikasi daftar status](https://www.w3.org/TR/vc-bitstring-status-list/) mencatat kegagalan mengambil data secara terpisah. Tidak satu pun dari dokumen itu menentukan syarat penerima di Taman Eden.

## Menemukan kembali hasil kerjamu

🔖 Simpan tautan ke [buku asli](../../governance/developer-rewards/ledger/逐筆帳.csv) bertanggal 2026-12-31 menurut waktu Taipei. Cari `A16`. [Pengujian berikutnya](../../research/outcomes/workbook.test.ts#L35-L45) membaca berkas yang sama dan membandingkan seluruh 19 entri. Pengujian ini sudah dijalankan di sini. Jika perangkat lunak `unzip` tidak tersedia, pengujian dilewati.

Sekarang tukar kedua nama pada catatan janji dan juga pada catatan pembayaran. Kedua kolom kembali cocok, tetapi kekurangan 30 kini tercatat atas nama yang berbeda. Buku itu saja tidak bisa menunjukkan siapa yang menerima uang atau siapa yang mengubah catatan.

Selama masih punya akses, kamu bisa kembali lewat [tautan ke versi tersebut](https://docs.github.com/en/repositories/working-with-files/using-files/getting-permanent-links-to-files) untuk melihat bagaimana karyamu digunakan di sini. Tautan ini tidak membuktikan identitasmu dan tidak menjamin akses sepuluh tahun lagi.

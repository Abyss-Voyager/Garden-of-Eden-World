# Dua belas buah dan satu nama yang mungkin terlupakan

[📚 Panduan membaca](guide.md) · [English](../../research/outcomes/harvest.md) · [🌐 15](../README.md)

↪ [Dua latihan dengan kertas dan pensil](desk.md)

**🟡 Simulasi di atas kertas** · [繁體中文](../../research/outcomes/十二顆果實.md) · [Baca kata pengantar](preface.md) · [Matematika](mathematics.md) · [Ekonomi](economy.md)

🟡 [Bagaimana jika yang kita lihat hanya hasil panen saat semua orang bekerja bersama?](evidence.md) Jangan mengesampingkan kombinasi yang belum dicoba.

> Sepuluh tahun lagi kita masih bisa menunjukkan apa yang telah diperbaiki. Bisakah kita menemukan orang yang memperbaikinya?

## Mulailah dengan air

Dalam contoh pertama ini, semua orang memiliki kartu. Ada tiga orang. Seorang menanam, seorang mengalirkan air lewat pipa, dan seorang lagi mengangkut air. Menanam selalu diperlukan. Berapa banyak buah yang bisa dihasilkan setiap kombinasi tindakan? Untuk setiap kemungkinan, gunakan 12 buah yang sama.

| Pasokan air setelah penanaman | Menanam | Mengairi lewat pipa | Mengangkut air |
| --- | ---: | ---: | ---: |
| Air hanya bisa disalurkan lewat pipa | 6 | 6 | 0 |
| Setiap cara, jika digunakan sendiri, cukup untuk mengairi seluruh kebun | 8 | 2 | 2 |
| Tanaman hanya berbuah jika kedua cara digunakan | 4 | 4 | 4 |
| Pipa saja sudah cukup. Jika air hanya diangkut, kebun bisa menghasilkan 6 buah. | 7 | 4 | 1 |

Kami mencoba keenam kemungkinan urutan tindakan dan menghitung rata-rata tambahan hasil panen dari setiap tindakan. Pada baris terakhir, mengangkut air hanya menambah 6 buah dalam satu urutan, yaitu menanam, lalu mengangkut air, baru kemudian mengalirkan air lewat pipa. Rata-rata tambahan dari mengangkut air adalah 1 buah. [Latihan Shapley](mathematics.md) ini mengandaikan bahwa pilihan tersebut benar-benar bisa dijalankan. Akun tambahan ataupun tagihan komputasi yang lebih besar tidak membuktikan adanya cara lain yang juga bisa berhasil.

❓ Pada baris kedua, orang yang menyediakan jalur cadangan mendapat 2 buah. Penanam dan orang yang mengairi lewat pipa bisa menghasilkan seluruh 12 buah bersama-sama. Apakah keduanya juga berhak membawa seluruh hasil panen itu ke tempat lain? Siapa yang bisa menghasilkan buah dan siapa yang berhak atas buah itu adalah dua pertanyaan berbeda.

## Sekarang gunakan dua petak yang berbeda

Di satu petak, penanaman dan hujan menghasilkan 4 buah. Di sana hanya penanam yang mendapat pengakuan atas kontribusinya. Di petak lain, penanam dan orang yang mengairi lewat pipa bersama-sama menghasilkan 8 buah dan membaginya sama rata. Semua air yang diangkut habis karena kebocoran. Hasil kedua petak ini bisa dijumlahkan karena petaknya berbeda. Dari kedua petak, penanam mendapat 8, orang yang mengairi lewat pipa mendapat 4, dan pengangkut air mendapat 0.

| Fakta mana yang dapat diverifikasi? | Bagian perorangan | Aset bersama | Status kartu belum diketahui | Kontributor belum diketahui |
| --- | ---: | ---: | ---: | ---: |
| Kontributor di kedua petak diketahui, keduanya memenuhi syarat | 12 | 0 | 0 | 0 |
| Orang yang mengairi lewat pipa dipastikan tidak memiliki kartu | 8 | 4 | 0 | 0 |
| Orang yang mengairi lewat pipa sudah diketahui, status kartunya belum jelas | 8 | 0 | 4 | 0 |
| Hanya pada petak yang mengandalkan hujan kita bisa memastikan siapa kontributornya | 4 | 0 | 0 | 8 |

Pada setiap baris, kartu penanam di petak yang mengandalkan hujan sudah terverifikasi. Jumlah setiap baris adalah 12. **Penerima yang tercantum di sini masih berupa usulan.** Jika para kontributor sudah menerima 8 dan 4 untuk aset bersama masih dalam perjalanan, bagian yang dialokasikan untuk aset bersama adalah 4, jumlah yang dipastikan sudah masuk adalah 0, dan transfer yang menunggu konfirmasi adalah 4. Hitung setiap buah satu kali saja. Bandingkan [tiga pengiriman](../../research/outcomes/fruit-receipts.csv). Jika 4 sisanya justru diberikan kepada penanam, totalnya tetap 12. Penanam mendapat kelebihan 4 dan aset bersama kekurangan 4. [Telusuri bukti penerimaannya](receipts.md).

## Sepuluh tahun kemudian

| Catatan apa yang masih ada? | Apa yang masih dapat ditunjukkan? |
| --- | --- |
| Hasil pengujian bertanggal dan rujukan ke revisi tertentu | Dampak perbaikan dalam kondisi tersebut. Periksa secara terpisah apakah perbaikan itu digunakan di kemudian hari. |
| Hanya nama tindakan dan pernyataan bahwa pelakunya tidak memiliki kartu | Kita mungkin bisa menemukan hasil kerjanya. Dari catatan ini saja, kita tidak bisa mengenali orang yang mengerjakannya atau menyimpulkan bahwa ia memilih untuk merahasiakan identitasnya. |
| Belakangan, seseorang mengaku sebagai pembuatnya | Catat pengakuan itu sebagai klaim. Periksa bukti independen yang tersedia dan apa saja yang ingin diungkapkan oleh kontributor. |

Di Taman Eden, bagian kontributor yang dipastikan tidak memiliki kartu menjadi sumbangan untuk aset bersama. Ketentuan itu hanya menjelaskan ke mana bagiannya disalurkan. Perlu bukti tersendiri untuk menyimpulkan bahwa ia rela tidak mendapat pengakuan. Jika akun tidak ditemukan atau dompet hilang, kepastiannya masih perlu diperiksa. Klaim yang diajukan kemudian tidak otomatis mengembalikan bagian yang sudah masuk ke aset bersama.

🟡 Coba simpan rujukan yang bisa diakses publik ke hasil kerja dan pengujiannya, tanpa menyertakan informasi kontak atau bukti penerimaan pribadi. Jika belum bisa dipastikan siapa yang mengerjakannya, nyatakan demikian. Jika tautan itu bisa mengungkap identitas seseorang yang menghendaki privasi, jangan tampilkan tautan tersebut kepada publik. Menyimpan rujukan tidak menjamin bukti yang dirujuk akan tetap tersedia.

❓ Bagaimana agar sepuluh tahun lagi seseorang bisa kembali atas kemauannya sendiri, membuktikan perannya, dan tetap tidak muncul di papan peringkat publik? Perlukah seseorang menyimpan bukti yang diperlukan? Jika ya, siapa?

[Ulangi perhitungannya](../../research/outcomes/harvest.test.ts) · [Apa yang dianggap sebagai hasil?](outcomes.md)

```sh
bun test ./research/outcomes/harvest.test.ts
```

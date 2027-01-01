# Kebun buah lain, satu frasa pendek

[📚 Panduan membaca](guide.md) · [English](../../integrations/other-garden.md) · [🌐 15](../README.md)

↪ [Jadwal kereta api dan program komputer](packed.md)

🟡 [Dua entri tentang kereta api](two.md) · [Cari catatan asli](desk.md)

Frasa pendek yang kami coba sebagai pengganti di satu kamus ternyata memang ada di [kamus lain](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L199). Bisakah kita menelusuri apa yang berubah bagi pembaca?

## Tutupi dua baris dengan jari

Setiap kali mencoba, gunakan [24 bagian yang sama dari satu pengujian OpenCC](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json#L2196-L2202). Di salinan kamus lain itu, ada tiga entri yang bisa ditampilkan atau disembunyikan. Ubah hanya pilihan itu. C mempertahankan [`車運行`](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L199). D mempertahankan `運行時間`. E mengubah `運行時` menjadi `執行時期`. [Dua entri terakhir saling tumpang tindih](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L1121-L1128).

| Entri yang terlihat | Jumlah yang cocok dengan kunci jawaban dari 24 bagian | Hasil untuk bagian 14 |
| --- | ---: | --- |
| — | 14 | `執行時間` |
| C | 24 | `執行時間` |
| D | 14 | `運行時間` |
| CD | 23 | `運行時間` |
| E | 13 | `執行時期間` |
| CE | 23 | `執行時期間` |
| DE | 14 | `運行時間` |
| CDE | 23 | `運行時間` |

Mulailah dengan CDE. Tutupi D saja. Jumlah yang cocok dengan kunci jawaban tetap 23, tetapi hasilnya berubah. Kembali ke awal dan tutupi E saja. Hasilnya tetap sama. Jika keduanya ditutupi, hasil untuk bagian 14 cocok dengan jawaban acuan `執行時間`. Skornya mencapai 24.

Sekarang tutupi ketiga entri, lalu buka D saja. Bagian 5 tentang kereta api, `火车运行时间`, kini cocok dengan kunci jawaban. Bagian 14, `运行时间`, justru tidak lagi cocok. Jumlah yang cocok tetap 14. Kalimat mana yang dibutuhkan pembaca?

## Apa yang bisa kita telusuri?

Semua tanggal berikut merujuk pada bulan Desember 2026 dan mengikuti waktu UTC. Pada tanggal 20, entri `列車運行` muncul di [OpenCC](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde), lalu di [opencc-fmmseg](https://github.com/laisuk/opencc-fmmseg/blob/413af44dae9bf7f4dbfcbb5d19c2f3b7a9ba9fee/dicts/TWPhrases.txt#L170). Pada tanggal 26, seseorang mengajukan [usulan tentang kereta api](https://github.com/BYVoid/OpenCC/pull/1564) di OpenCC. Kemudian pada hari yang sama, [opencc-fmmseg mengganti entri yang lebih panjang](https://github.com/laisuk/opencc-fmmseg/commit/7c1af3cafd3092a27328337191ae475e012b2824) dengan C dan menambahkan D. Pada tanggal 27, OpenCC [menggabungkan entri lain](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary/TWPhrases.txt#L536), yaitu `火車運行`.

Dari tanggal saja, kita tidak bisa tahu siapa yang meminjam ide dari siapa. [Pemeriksaan ulang buku catatan](desk.md) mendokumentasikan satu contoh penggunaan di sini. Untuk menunjukkan bahwa kelompok lain merasakan manfaatnya, kita perlu melihat tugas mereka, hasil sebelum dan sesudah perubahan, serta apa lagi yang berubah. ❓ Untuk para pembaca ini, kita masih belum punya bukti tersebut.

[Perbandingan kecil yang kami lakukan](../../integrations/other-garden.ts) dan pemeriksaan dengan OpenCC 1.1.7 di komputer kami memberikan hasil yang sama untuk kedelapan baris. Di komputer kami, pengaturan `s2twp` yang sudah terpasang tetap kami gunakan. Kami hanya mengganti tabel frasa Taiwan. Kami tidak menjalankan perangkat lunak dari proyek lain itu. Pengujian ini mengukur kecocokan dengan satu kunci jawaban. Jika kunci jawabannya berbeda, hasil perbandingan bisa berbalik.

[Contoh yang bisa dibuka tanpa internet](../../integrations/other-garden.test.ts) · [Periksa kedua berkas data publik](../../integrations/other-garden.ts)

```sh
bun test ./integrations/other-garden.test.ts
bun integrations/other-garden.ts --fetch
```

# Satu alat. Berapa masalah yang berhasil diselesaikannya?

[🌱 Tempat kompos · Menunggu tinjauan pemilik kebun](../../compost/README.md) · [🔴 C · Contoh pembanding belum ada](../../compost/inbox/2026-12-31/review.md#c)

[📚 Panduan membaca](guide.md) · [English](../../research/outcomes/one.md) · [🌐 15](../README.md)

↪ [Bisakah satu halaman yang hilang mengubah jawabannya?](missing.md)

🟡 [Coba tantangan berhadiah](bounty.md) · [Enam pohon](matrix.md) · [Periksa draf](contract.md)

**Tiga laporan menjelaskan perbaikan yang sama. Seseorang mengirimkan perbaikan itu berulang kali. Berapa hasil yang bisa Anda buktikan?**

<details>
<summary>Cek jawabanmu</summary>

Jumlah laporan saja belum cukup. Jika terbukti perbaikan itu menyelesaikan satu masalah, hitung **1** hasil. Mengirim ulang bukti yang sama menambah **0** hasil.

</details>

✏️ Tulis satu baris untuk dibaca besok. Dugaanku ＿＿. Yang kulihat ＿＿. Petunjuk yang mengubah pikiranku ＿＿.

[Simpan catatan](note.md) · [Bisakah kamu memakai semua 70 token?](reserved.md) · [🧭 Kembali ke panduan](guide.md)

## Dua pertanyaan yang disepakati sejak awal

💰 **Siapa yang menerima jumlah uang yang keliru?** [Jumlah yang dijanjikan kepada dua orang](../../governance/developer-rewards/ledger/entries.csv) masing-masing adalah 30 dan 100. Jika pembayarannya sudah benar, biarkan saja. Jika mereka menerima 60 dan 70, tunjukkan kedua selisihnya. Orang pertama menerima kelebihan 30 dan orang kedua kekurangan 30. Total yang dijanjikan dan total yang dibayarkan sama-sama 130.

🧾 **Apakah kuitansi yang sama dicatat dua kali untuk porsi yang sama?** Ikuti [contoh di atas kertas](receipts.md). Tandai M dan Q untuk diperiksa kembali. Terima C karena pembagiannya sudah disetujui. Terima E dan F karena dalam masing-masing contoh, transfer yang berbeda menggunakan kode transaksi yang sama.

## Temukan hasil yang hilang

| Uji coba | 💰 | 🧾 | Hasil yang terbukti |
| --- | --- | --- | ---: |
| T | ❌ | ❌ | 0 |
| P | ✅ | ❌ | 1 |
| S | ✅ | ❌ | 1 |
| R | ❌ | ✅ | 1 |
| B | ✅ | ✅ | 2 |

T hanya memeriksa totalnya. P juga memeriksa jumlah yang diterima setiap orang. S memberi peringatan setiap kali ada kode transaksi yang berulang, sehingga muncul peringatan keliru pada C, E, dan F. R mendeteksi kuitansi yang dicatat dua kali untuk porsi yang sama, tetapi hanya memeriksa total uangnya. B lulus kedua kelompok pengujian.

**Anda mengganti P dengan R. Apakah hasil pertama masih ada?**

<details>
<summary>Balik untuk melihat jawaban</summary>

P dan R masing-masing menunjukkan satu hasil. R mendapat kemampuan memeriksa kuitansi, tetapi kehilangan kemampuan memeriksa jumlah uang per orang. Menggabungkan laporan dari kedua uji coba itu tidak membuktikan bahwa satu versi bisa melakukan keduanya. Saat P diganti dengan B, satu-satunya tambahan adalah pemeriksaan kuitansi.

</details>

## Ulangi perbaikan yang sama

Catat bahwa satu laporan diulang 100 kali. P tetap menunjukkan satu hasil dan T tetap nol. Kami hanya mengubah jumlah pengulangan dalam sebuah pengujian. Kami tidak mengirim apa pun.

Tutupi hasil salah satu contoh yang wajib diuji pada B. Pertanyaan terkait tetap belum terjawab. Jika Anda menunjukkan pengamatan yang saling bertentangan untuk contoh itu dalam uji coba yang sama, jawabannya tetap diperdebatkan meski jumlah pengulangannya sangat besar. Biarkan hasil lainnya tetap terlihat.

[Coba lakukan pemeriksaan](../../research/outcomes/ledger.test.ts) · [Lihat cara menghitungnya](../../research/outcomes/one-result.ts)

Dalam contoh ini, kita mengandaikan bahwa seorang peninjau sudah mencocokkan setiap laporan dengan pertanyaan, versi, dan pengujian yang sesuai. Contoh ini hanya mencakup ketujuh pemeriksaan tersebut. ❓ Siapa yang menyepakati bahwa sebuah pertanyaan baru memang berbeda? Beberapa orang bisa berkontribusi pada satu hasil. Hitungan ini tidak menentukan seberapa besar jasa masing-masing orang dan tidak memicu pembayaran apa pun.

```sh
bun test ./research/outcomes/ledger.test.ts
```

## Coba ubah pertanyaannya

Misalkan peninjau yang sama memeriksa P, lalu R, lalu B. Pada setiap tahap, hitung pertanyaan berbeda yang pengujiannya pernah berhasil setidaknya sekali sampai saat itu. Jumlahnya 1, lalu 2, lalu 2. Pada B, pemeriksaan jumlah uang per orang kembali tersedia. Tahap tanpa bukti punya arti yang berbeda dari pemeriksaan yang gagal.

Sekarang coba kesepakatan lain di atas kertas. Minta agar peringatan muncul setiap kali kode transaksi berulang. Biarkan keluaran T, P, S, R, dan B tetap sama. Skornya kini berturut-turut menjadi 0, 1, 2, 0, dan 1. S memeriksa jumlah uang per orang dengan cara yang sama seperti P. Hanya peringatan tentang kuitansi yang didasarkan pada kode transaksi saja.

**Ada jebakan dalam pengujian kami sendiri.** Dalam kelima contoh kuitansi, ada kode yang berulang. Dengan pertanyaan baru, bahkan alarm yang terus berbunyi pun akan lulus. Coba [contoh I](../../governance/bounties/examples/matches.csv). Ada dua kode yang berbeda. Alarm seharusnya tidak berbunyi.

Kembali ke pertanyaan semula. Pada Q, coba ganti dua catatan yang masing-masing bernilai 5 menjadi 6 dan 4. Totalnya tetap 10. Alat yang mencari baris yang sama persis kini melewatkan pasangan itu. Kuitansi yang sama tetap tercatat dua kali untuk porsi yang sama. Cari tahu penyebabnya sebelum menarik kesimpulan. Jika kedua catatan masing-masing bernilai 6, totalnya juga akan melebihi jumlah yang disepakati, yaitu 10.

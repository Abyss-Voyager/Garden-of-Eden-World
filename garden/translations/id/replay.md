# Kalau dua baris bertukar tempat, bisakah bagian suatu proyek berubah?

[📚 Panduan membaca](guide.md) · [English](../../research/conditions/replay.md) · [🌐 15](../README.md)

🟡 [Pertanyaan sebelumnya tentang pembulatan](compare.md) · [Tinggalkan catatan](note.md)

Proyek, bulan yang tercatat, dan tindakan yang dilakukan tetap sama. Hanya dua baris yang bertukar tempat. Sebelum membuka jawaban, tuliskan tebakanmu. **Dari 303 nilai alokasi, berapa yang akan berubah?**

<details>
<summary>Periksa tebakanmu</summary>

**75 nilai alokasi berubah.** Dalam percobaan ini, 2 naik dan 73 turun. Perubahan terbesar mencapai 21,63 OP. Kami hanya menukar posisi dua catatan untuk pengembang dan alat yang sama. Kedua catatan itu berasal dari bulan yang berbeda.

Simpan tebakanmu dan hasil yang kamu lihat. Kalau hanya hasilnya yang dicatat, orang lain tidak akan tahu apakah kamu berubah pikiran.

Seberapa besar perubahannya? Setelah pembulatan, dari 75 nilai yang berubah, jumlah kenaikannya 21,93 OP dan jumlah penurunannya 21,99 OP. Jika seluruh urutan catatan aktivitas dibalik, 75 nilai juga berubah. Total kenaikannya 3 117,33 OP dan total penurunannya 3 117,39 OP. Dalam kedua perbandingan, 220 nilai nol dan 8 nilai yang sudah mencapai batas atas tetap sama.

Kedua baris itu hanya berbeda pada kolom bulan. Menukar bulannya saja menghasilkan berkas yang persis sama dengan menukar kedua baris. Hitung sebagai satu pengamatan. Kami membaca kode proyek asal dan menjalankan [program kedua buatan kami](../../research/conditions/second-approach.ts) untuk urutan asli dan urutan terbalik seluruhnya.

</details>

## Dari mana asal tambahan 0,04 itu?

Dalam contoh ini, satuan tokennya adalah OP. Untuk satu putaran pendanaan Optimism bagi alat pengembang, kami menggunakan [lima tabel masukan](https://github.com/ethereum-optimism/Retro-Funding/tree/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/data) dan [pengaturan perhitungan](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml). Kami mencocokkan hasil hitungan kami dengan [nilai yang ditampilkan](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json) berdasarkan ID proyek. Hasilnya sama untuk **303 dari 303** proyek, termasuk 220 proyek dengan nilai nol. Sebelum pembulatan, totalnya 500 000 OP dengan selisih kurang dari sepersejuta OP. Setelah nilai di setiap baris dibulatkan ke dua angka di belakang koma, 44 naik dan 31 turun. Totalnya menjadi 500 000,04 OP.

Perhitungan kami menunjukkan selisih yang sama. [Berkas yang dipublikasikan](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/README.md#L212-L217) hanya untuk menampilkan hasil. Berkas itu saja tidak dapat membuktikan eksekusi perhitungan mana yang menghasilkannya atau apakah ada yang menerima pembayaran.

## Catatan sama, urutan berbeda

| Percobaan | Naik | Turun | Tetap | Total dalam OP |
| --- | ---: | ---: | ---: | ---: |
| Urutan awal | 0 | 0 | 303 | 500 000,04 |
| Tukar posisi kedua catatan tadi saja | 2 | 73 | 228 | 499 999,98 |
| Balik urutan semua baris aktivitas | 39 | 36 | 228 | 499 999,98 |
| Urutkan menurut bulan, dari yang paling awal | 42 | 33 | 228 | 500 000,02 |
| Balik urutan hanya di dalam tiap kelompok baris berurutan dari bulan yang sama | 0 | 0 | 303 | 500 000,04 |
| Balik urutan baris paket saja | 0 | 0 | 303 | 500 000,04 |

Bandingkan setiap baris dengan hasil dari urutan awal. Dua percobaan menghasilkan total yang sama, yaitu 499 999,98. Saat seluruh urutan dibalik, perubahan terbesar mencapai 459,11 OP. Proyek yang memenuhi syarat tetap sama dalam semua percobaan ini.

**Mengapa urutan berpengaruh di sini?** Bayangkan sebuah pipa yang bercabang ke barat dan timur. Bobot cabang barat adalah 1. Di cabang timur ada dua nilai yang tercatat, yaitu 1 lalu 3. Simpan hanya nilai yang terakhir dibaca. Perbandingan bobot timur dan barat kini 3 banding 1. Baca lembar catatan yang sama dari belakang ke depan, maka perbandingannya menjadi 1 banding 1.

[Perhitungan ini](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/devtooling.py#L125-L135) menggunakan [PageRank](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/devtooling.py#L500-L563). Saat hubungan yang sama dengan arah yang sama muncul lagi, bobotnya diperbarui di [graf](https://networkx.org/documentation/stable/reference/classes/generated/networkx.DiGraph.add_weighted_edges_from.html). Hanya bobot yang lebih besar dari nol yang masuk ke graf. Catatan yang dibaca belakangan dalam berkas bisa saja mencatat kejadian yang lebih awal. [Tahap alokasi](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/allocator.py#L53-L74) membagi anggaran yang jumlahnya tetap, jadi satu perubahan bisa memengaruhi proyek lain.

## Apa yang bisa mengubah kesimpulan?

Setelah membalik seluruh urutan, kami mencoba menukar posisi dua catatan saja. Kami menelusuri kombinasi pengembang dan alat sesuai urutan dalam berkas. Untuk tiap kombinasi, kami memeriksa apakah catatan pertama dan terakhir yang berbobot positif berasal dari bulan yang berbeda. Pada kombinasi pertama yang memenuhi syarat ini, kami hanya menukar posisi kedua catatan tersebut. Dalam percobaan terpisah, kami hanya mengubah [batas toleransi untuk menghentikan perhitungan](https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.link_analysis.pagerank_alg.pagerank.html) dari `1e-8` menjadi `1e-12`. Akibatnya, 6 nilai alokasi masing-masing berubah sebesar 0,01 OP.

Dua program yang dibuat secara terpisah memberikan hasil perhitungan yang cocok satu sama lain, baik pada urutan awal maupun saat seluruh urutan aktivitas dibalik. Keduanya mengacu pada metode asli yang sama. Menukar posisi dua catatan saja adalah percobaan lanjutan. Tak satu pun dari percobaan ini mengungkap niat siapa pun atau urutan yang diinginkan komunitas.

❓ Urutan apa yang penting untuk tugas ini? Coba balik urutan halaman buku catatan tanpa mengubah tanggalnya. Lalu coba ubah tanggalnya. [Coba hilangkan satu halaman](missing.md).

[Contoh luring](../../research/conditions/replay.test.ts) · [Ulangi perhitungan jika mau](../../research/conditions/replay.ts) · [Cara skor sampai ke program pembagi anggaran](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/utils/process_models.py#L138-L165)

Jika dijalankan dari direktori utama proyek, `bun test ./research/conditions/replay.test.ts` menggunakan data rekaan. Dengan Bun 1.3.14, `bun run research/conditions/replay.ts --fetch` mengunduh 7 berkas data publik yang sudah ditentukan, memeriksa sidik jari digitalnya, lalu menampilkan total dan jumlah entri. Nilai alokasi pada kolom yang namanya berakhir dengan `Cents` dinyatakan dalam satuan seperseratus OP.

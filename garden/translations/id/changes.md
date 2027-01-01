# Empat perubahan, empat jawaban yang tak lagi cocok

[🌱 Tempat kompos · Menunggu tinjauan pemilik kebun](../../compost/README.md) · [🔴 A · Soal yang sama dipakai lagi](../../compost/inbox/2026-12-31/review.md#a)

[📚 Panduan membaca](guide.md) · [English](../../integrations/changes.md) · [🌐 15](../README.md)

**🟡 Perbandingan lokal** · [繁體中文](../../integrations/答對更多以後.md) · [Kereta api](two.md) · [Baca setiap baris](../../integrations/examples/changes.csv)

**Sebelumnya 65 jawaban cocok. Setelahnya 90 jawaban cocok. Apakah semua jawaban yang tadinya cocok tetap cocok?**

Di sini “sebelumnya” mengacu pada `base`, yaitu konfigurasi campuran pertama. Dengan instalasi asli tanpa perubahan, ada 31 jawaban yang cocok. Ketiga titik awal itu dibandingkan di bawah ini.

<details>
<summary>Lihat baris 3, 17, 60, dan 113</summary>

Keempat jawaban itu tadinya cocok, lalu menjadi tidak cocok. Sebaliknya, 29 jawaban lain yang tadinya tidak cocok menjadi cocok. Secara keseluruhan, jumlah yang cocok bertambah 25. Cari keempat nomor baris itu di kolom pertama, `eligible_row`. Dalam perbandingan ini, satu baris mewakili satu kasus uji. Baris itu tidak memberi tahu berapa banyak orang yang menggunakan frasa tersebut.

| Di antara 116 kasus lainnya | Cocok setelahnya | Tidak cocok setelahnya |
| --- | ---: | ---: |
| Cocok sebelumnya | 61 | 4 |
| Tidak cocok sebelumnya | 29 | 22 |

Dari 22 jawaban yang tetap tidak cocok, lima berubah menjadi jawaban lain. Sebanyak 17 lainnya tetap sama seperti sebelumnya.

</details>

## Dapatkah perubahan yang sama membantu sekaligus merugikan?

Ambil satu kalimat dalam bahasa Tionghoa. Tentukan dulu batas antarkata (`S`). Lalu cari frasanya di kamus (`P`). Kedua langkah ini menggunakan berkas yang sama pada tahap yang berbeda. Coba ubah data untuk satu tahap saja setiap kali menguji.

| Jumlah kecocokan dari 116 | Pencarian frasa versi lama | Pencarian frasa versi baru |
| --- | ---: | ---: |
| Pemisahan kata versi lama | 65 | 78 |
| Pemisahan kata versi baru | 64 | 85 |

Jika hanya tahap pemisahan kata yang diubah, jumlah jawaban yang cocok berkurang satu. Jika pencarian frasa sudah memakai versi baru, perubahan pada pemisahan kata justru menambah tujuh kecocokan. Pola berkurang dan bertambah ini tetap berlaku saat kami memvariasikan dua pengaturan lain, yaitu konversi karakter (`C`) dan varian regional (`V`). Jika keempatnya diubah, ada 90 kecocokan.

🟡 Coba semua kemungkinan urutan perubahan keempat pengaturan. Dalam 24 urutan, rata-rata perubahan jumlah kecocokan adalah 3, 18, 1,5, dan 2,5 sesuai urutan `S P C V`. Jika berkas yang dipakai bersama diubah satu kali untuk kedua tahap sekaligus, tersisa enam urutan. Rata-ratanya menjadi 21, 1,5, dan 2,5. Kedua cara menghasilkan tambahan total 25. Berkas, tahap kerja, dan orang adalah tiga hal berbeda. Angka ini tidak menentukan bayaran atau peringkat siapa pun.

## Yang kami periksa

Kami memakai 117 kasus yang memiliki keluaran acuan untuk `s2twp` dari 323 kasus di [berkas uji yang versinya sudah ditetapkan](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json). Kami menyisihkan soal tentang kereta api yang memicu pengujian ini. Jawabannya cocok pada semua 16 kombinasi. Soal ini ada di baris 88 dari 117 dan di baris 268 dalam daftar lengkap. Penomoran keduanya dimulai dari 1.

[Hitung ulang hasil pengamatan yang tersimpan](../../integrations/changes.test.ts) dengan `bun test ./integrations/changes.test.ts`. Langkah ini hanya memeriksa angkanya. `base` menggunakan berkas versi lama di keempat posisi. Setiap kolom berikutnya mencantumkan pengaturan yang diubah. Label menunjukkan perbandingan keluaran dengan jawaban yang disediakan dan dengan hasil awal.

| Label | Arti |
| --- | --- |
| `pass` | Masih cocok |
| `loss` | Tadinya cocok, kini tidak cocok |
| `gain` | Tadinya tidak cocok, kini cocok |
| `miss` | Teks sama, tetap tidak cocok |
| `other` | Teks berubah, tetap tidak cocok |

<details>
<summary>Cara memperoleh hasil pengamatan</summary>

Kami tetap menggunakan mesin OpenCC 1.1.7 yang sudah terpasang dan [urutan konversi versi lama](https://github.com/BYVoid/OpenCC/blob/e5d6c5f1b78e28a5797e7ad3ede3513314e544b7/data/config/s2twp.json). Kami membandingkan berkas teks dari [1.1.7](https://github.com/BYVoid/OpenCC/tree/e5d6c5f1b78e28a5797e7ad3ede3513314e544b7/data/dictionary) dan [revisi yang lebih baru](https://github.com/BYVoid/OpenCC/tree/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary). Kami memvariasikan `STPhrases` pada tahap pemisahan kata dan pencarian frasa. Pada dua tahap lainnya, kami memvariasikan `STCharacters` dan `TWVariants`. Kami selalu memakai `TWPhrases` versi baru, termasuk kedua entri tentang kereta api.

Untuk masing-masing dari 16 kombinasi, baca baris kamus dalam format UTF-8. Lewati baris kosong dan komentar yang diawali `#`. Konversikan seluruh masukan, lalu periksa apakah keluarannya sama persis dengan teks acuan. Ikuti urutan kasus dalam berkas. [Daftar masukan](../../integrations/examples/dictionary-inputs.csv) memuat versi dan sidik jari digital berkas. Pada pemeriksaan kedua, kami mengganti berkas teks versi lama dengan kamus yang sudah terpasang. Kedua konfigurasi memberikan keluaran yang sama dalam seluruh 1 872 perbandingan.

Kami sengaja memadukan beberapa versi. [Konfigurasi yang lebih baru](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/config/s2twp.json) memuat kamus tambahan dan tahap pemrosesan yang berbeda. Kami tidak menjalankan versi itu ataupun mengukur mutu bahasa secara umum. Kecocokan dengan teks acuan belum membuktikan bahwa pilihan katanya tepat.

</details>

❓ Dari empat jawaban yang tidak lagi cocok, mana yang akan mengubah keputusan Anda? Beri contoh situasi ketika pilihan kata yang lama penting.

## Apa yang terjadi saat kami mengembalikan entri lama?

🟡 **Prediksi kami meleset.** Setelah melihat empat jawaban yang tidak lagi cocok, kami menyimpan [rencana](../../integrations/examples/return-plan.json) di `615dfee`. Kami memperkirakan keempat jawaban itu bisa kembali cocok tanpa kehilangan satu pun dari 90 kecocokan. Kami menguji ulang soal yang sama.

Mulai dari `SPCV`. Pertahankan semua entri versi baru. Tambahkan satu kunci yang hilang (`二极管` dari baris 3) atau seluruh 713 kunci yang hilang dari berkas `STPhrases` versi lama, beserta nilai lamanya. Ubah hanya tahap yang dipilih. Bandingkan hasil [enam percobaan](../../integrations/examples/return-data.csv) dengan 90 kecocokan tadi. Seperti sebelumnya, sisihkan soal tentang kereta api. Jawabannya tetap cocok dalam setiap percobaan.

| Percobaan | Jumlah kecocokan dari 116 | Baris yang menjadi cocok | Baris yang tidak lagi cocok |
| --- | ---: | --- | --- |
| `one-S` | 91 | 3 | — |
| `one-P` | 90 | — | — |
| `one-SP` | 91 | 3 | — |
| `all-S` | 92 | 3, 17 | — |
| `all-P` | 89 | 113 | 44, 45 |
| `all-SP` | 91 | 3, 17, 60, 113 | 44, 45, 57 |

Pada percobaan terakhir, keempat jawaban kembali cocok. Namun, tiga jawaban yang sebelumnya baru menjadi cocok kini tidak cocok lagi. Jika hanya melihat nilai akhir, kita akan melihat tambahan satu kecocokan. Jika hanya melihat empat kasus yang dipilih, ketiga kecocokan yang hilang akan luput dari perhatian.

## Perubahan mana yang mempertahankan hasil yang sudah benar?

Dalam 16 kombinasi pertama, jawaban di baris 67 dan 80 juga sempat tidak cocok pada beberapa tahap peralihan. Keduanya kembali cocok di akhir. Dalam 24 urutan yang sama, kita bisa melacak dua perubahan secara terpisah. Kolom angka pertama melacak 51 jawaban yang awalnya tidak cocok. Kolom kedua melacak 65 jawaban yang awalnya cocok. Setiap angka menunjukkan rata-rata perubahan jumlah saat pengaturan itu diubah.

| Pengaturan | Kecocokan baru | Kecocokan awal yang hilang | Perubahan bersih |
| --- | ---: | ---: | ---: |
| `S` | 5,5 | 2,5 | 3 |
| `P` | 18,5 | 0,5 | 18 |
| `C` | 2 | 0,5 | 1,5 |
| `V` | 3 | 0,5 | 2,5 |

## Apakah keempat kasus itu gagal saat diuji oleh proyek asal?

Titik awalnya penting. [Paket 1.1.7 yang terpasang](../../integrations/examples/installed.csv) dengan kamus bawaannya menghasilkan 31 kecocokan dari 116 jawaban acuan versi baru. Dari baris 3, 17, 60, dan 113, hanya baris 3 yang cocok. Jawaban soal kereta api tidak cocok. Konfigurasi campuran yang kami jadikan acuan awal dengan 65 kecocokan sudah memakai kamus regional yang lebih baru.

Untuk revisi yang lebih baru, [pengujian di proyek asal](https://github.com/BYVoid/OpenCC/actions/runs/52046185307/job/160926248541) mencatat bahwa `CommandLineConvertTest.ConvertFromJson` lolos. [Kode pengujian](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/CommandLineConvertTest.cpp#L308-L392) membaca teks acuan sesuai konfigurasi, menjalankan alat konversi dengan `--include-tofu-risk-dictionaries`, membandingkan setiap baris, dan memeriksa jumlah baris. Keempat kasus ada dalam berkas itu. Hasil ini mendukung kesimpulan bahwa keempatnya cocok pada pengujian tersebut. Kami hanya melihat hasil keseluruhan, tanpa teks keluaran per kasus. Kami tidak menguji ulang hasil kompilasi itu secara lokal.

[Proses kompilasi](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/CMakeLists.txt#L137-L157) menghasilkan kamus tambahan dari frasa regional. Konfigurasi yang lebih baru memakainya pada kedua tahap. Ada beberapa hal yang berubah. Dari hasil pengujian itu saja, kita belum bisa mengetahui perubahan mana yang membuat jawaban tertentu menjadi cocok.

❓ Jika satu percobaan mempertahankan lebih banyak penggunaan lama sementara percobaan lain memperbaiki lebih banyak contoh yang memicu pengujian, penggunaan mana yang masih membutuhkan contoh dari pembaca?

## Satu hasil akhir, tiga titik awal

Pertahankan hasil `all-SP` sebesar 91. Tutupi kolom pertama, lalu coba jawab pertanyaan “Berapa banyak kecocokan yang hilang?”

| Titik awal | Kecocokan baru | Kecocokan yang hilang |
| --- | ---: | ---: |
| Instalasi asli, 31 kecocokan | 60 | 0 |
| `base`, 65 kecocokan | 26 | 0 |
| `SPCV`, 90 kecocokan | 4 | 3 |

Sementara itu, hasil akhir `all-S` adalah 92. Semua 31 kecocokan dari instalasi asli dan seluruh 90 kecocokan dari `SPCV` tetap bertahan. Namun, jawaban di baris 60 dan 113 yang cocok pada `base` kini tidak cocok. Pengujian di proyek asal menetapkan opsi tertentu secara eksplisit. Apa yang dilihat pembaca saat memakai pengaturan bawaan instalasi yang lebih baru masih perlu diperiksa secara terpisah.

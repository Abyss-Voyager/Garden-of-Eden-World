# Dua perbaikan, satu kereta api

[📚 Panduan membaca](guide.md) · [English](../../integrations/two-entries.md) · [🌐 15](../README.md)

↪ [Kebun buah lain, satu frasa pendek](other.md)

**🟡 Coba perubahan yang sama pada dua pengujian berbeda** · [繁體中文](../../integrations/兩行詞.md) · [Perbaikan pertama](phrases.md) · [Siapa yang menyusun pengujian ini?](credit.md)

Kedua kata dalam bahasa Tionghoa ini berarti kereta api. [Perubahan pertama](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde) mempertahankan `列車運行` (A). [Perubahan berikutnya](https://github.com/BYVoid/OpenCC/commit/a5180266ceec7881fa10e487d4c49f513ba80d9f) mempertahankan `火車運行` (B). Apa yang terjadi jika kita menilai keduanya dengan pengujian terdahulu?

| Entri yang aktif dalam satu salinan | [13 bagian pada pengujian terdahulu](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/test/testcases/testcases.json#L2196-L2202) | [24 bagian pada pengujian berikutnya](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json#L2196-L2202) | Apakah seluruh kalimat pada pengujian berikutnya sudah benar? |
| --- | ---: | ---: | --- |
| Tidak satu pun | 11 | 14 | ❌ |
| Hanya A | 13 | 16 | ❌ |
| Hanya B | 11 | 22 | ❌ |
| Keduanya | 13 | 24 | ✅ |

Pengujian terdahulu sama sekali tidak menguji B. Pada pengujian yang lebih panjang, hanya A yang memperbaiki bagian 1 dan 2. Hanya B yang memperbaiki bagian 4 sampai 11. Sebanyak 14 bagian lainnya sudah lolos. Sedikit perbedaan dalam pengujian bisa mengubah pekerjaan mana yang terlihat hasilnya.

## Apa yang kita hitung?

Coba tambahkan A lebih dulu, lalu B. Ulangi dari awal dengan urutan terbalik. Hitung rata-rata tambahan yang diberikan masing-masing dalam kedua urutan itu.

| Pertanyaan | Rata-rata tambahan dari A | Rata-rata tambahan dari B |
| --- | ---: | ---: |
| Berapa tambahan bagian yang lolos pada pengujian terdahulu? | 2 | 0 |
| Berapa tambahan bagian yang lolos pada pengujian berikutnya? | 2 | 8 |
| Apakah seluruh kalimat pada pengujian berikutnya lolos jika satu kalimat yang lolos dihitung sebagai 1? | 1/2 | 1/2 |

Pada baris terakhir, apa pun urutannya, entri yang ditambahkan kedua membuat seluruh kalimat benar. Masing-masing mendapat giliran kedua satu kali. Menghitung lebih banyak contoh untuk frasa yang sama bisa membuat bobotnya tampak lebih besar. Angka ini menunjukkan pengaruh pada satu pengujian dengan kondisi yang disebutkan. Angka itu tidak menentukan bagian seseorang, jumlah orang yang terbantu, ataupun jumlah hasil yang berbeda.

## Menelusuri versi yang lebih lama

Kami selalu menguji 24 bagian yang sama. [Kamus versi Oktober](https://github.com/BYVoid/OpenCC/blob/bcf847cf3fbd79c74779567f9a491ea8ab878183/data/dictionary/TWPhrases.txt#L734) mendapat nilai 14. Tepat [sebelum A](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/data/dictionary/TWPhrases.txt#L786) nilainya 14, setelah A menjadi 16, [sebelum B](https://github.com/BYVoid/OpenCC/blob/7a1d203d6f62c8917abf96da25f5d8bb1ffd6dd2/data/dictionary/TWPhrases.txt#L138) tetap 16, dan setelah B menjadi 24. Kedua pengujian bernilai 14 gagal pada bagian yang sama. Begitu pula kedua pengujian bernilai 16. Ada entri lain yang berubah di antara kedua perbaikan itu. Catatan beberapa versi ini tidak membuktikan bahwa frasa tersebut belum pernah dikonversi dengan benar sebelumnya.

Tabel di atas hanya menggunakan [kamus setelah B](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary/TWPhrases.txt#L536). Beberapa entri dikeluarkan dari salinan di memori komputer. Susunan yang hanya memuat B merupakan pengandaian. Kami juga menguji 24 bagian itu dengan OpenCC 1.1.7 yang sudah terpasang, memakai berkas kamus teks yang sama. Bagian yang cocok dan yang tidak cocok sama persis. Mesin tersebut dan [alat pembanding sederhana](../../integrations/two-entries.ts) memakai pengujian serta teks acuan yang sama.

<details>
<summary>Ulangi perbandingan</summary>

Perintah pertama menggunakan contoh pembanding fiktif yang tersimpan secara lokal. Perintah kedua memeriksa tujuh berkas data publik pada revisi yang sudah ditentukan. Perintah itu hanya mengulang kasus ini dalam satu arah konversi, tanpa memasang atau menjalankan proyek asal.

```sh
bun test ./integrations/two-entries.test.ts
bun run integrations/two-entries.ts --fetch
```

</details>

❓ Sebelum pekerjaan dimulai, teks apa yang perlu bisa dibaca dengan benar oleh orang yang meminta bantuan? Apa yang harus tetap berfungsi setelah perubahan?

## 🟡 Bagaimana jika satu baris lain bisa menangani kedua tugas itu?

Hanya pada salinan, tambahkan entri C yang lebih pendek, yaitu `車運行`. Entri ini tidak ada dalam kamus yang diuji. Kami membuat alternatif ini untuk latihan, tanpa menyatakan bahwa proyek perlu mengadopsinya.

| Pada pengujian berikutnya | A | B | C |
| --- | ---: | ---: | ---: |
| Mulai dengan ketiga entri. Berapa bagian yang tadinya benar menjadi salah jika satu entri dihilangkan? | 0 | 0 | 0 |
| Rata-rata tambahan bagian yang benar dalam keenam urutan penambahan entri | 1 | 4 | 5 |
| Rata-rata tambahan nilai jika hanya kalimat yang seluruhnya benar yang dihitung | 1/6 | 1/6 | 4/6 |

Dengan C saja, seluruh 24 bagian lolos. Begitu juga dengan gabungan A dan B. Dari enam urutan, C membuat seluruh kalimat benar sebanyak empat kali. A dan B masing-masing melakukannya satu kali. Jika pilihan yang tersedia berubah, angkanya ikut berubah meski kalimat akhirnya tetap sama. C tidak ada dalam pekerjaan awal. Entri yang baru dibuat belakangan tidak bisa dianggap berjasa dalam pekerjaan terdahulu.

Dari 323 kasus di [berkas yang lebih baru](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json), 117 memuat jawaban untuk arah konversi ini. Tidak satu pun dari 116 masukan lainnya memuat frasa yang lebih pendek itu, baik dalam aksara Tradisional maupun Sederhana. Untuk setiap masukan dari 116 masukan tersebut, mesin lokal menghasilkan teks yang sama dalam kedelapan kombinasi. Hanya 65 hasil yang cocok dengan jawaban yang tersedia. Kami memakai mesin lokal versi 1.1.7 dengan kamus regional yang lebih baru dan membiarkan tahap lainnya tetap seperti semula. Penyebab 51 perbedaan lainnya belum kami ketahui.

Jalankan `bun run integrations/substitute.ts --fetch` untuk [menguji delapan kombinasi dan mencari teks yang persis sama](../../integrations/substitute.ts). Perintah ini memakai alat pembanding sederhana dan dua berkas publik. Kami menguji mesin lengkap secara terpisah di komputer lokal. [Latihan terakhir](../../integrations/two-entries.test.ts) menunjukkan mengapa jawaban acuan untuk contoh baru memerlukan bukti tersendiri.

[Jawaban mana yang berubah saat kami mengganti kamus lain?](changes.md) Dalam satu perbandingan atas 116 masukan yang sama, 29 jawaban yang semula berbeda menjadi cocok dan empat jawaban yang tadinya cocok menjadi berbeda.

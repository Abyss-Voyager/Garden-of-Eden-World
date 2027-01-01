# Bisakah satu halaman yang hilang mengubah jawabannya?

[📚 Panduan membaca](guide.md) · [English](../../research/outcomes/missing.md) · [🌐 15](../README.md)

🟡 Permainan di atas kertas · [Dua daftar](desk.md) · [Dua tugas](one.md)

## Siapa yang berhak atas 4 buah itu?

Upah orang yang membawa air adalah 4 buah. Namanya tidak tercantum dalam daftar A. Setiap kali ditanya apakah 4 buah itu boleh dijadikan milik bersama, seorang pemain selalu menjawab “**tidak**”. Berapa kali jawaban itu benar?

Sebelum membalik kartu, tulis tebakanmu di kertas. Simpan bersama jawabanmu setelah melihat kartu. Dari jawaban benar saja, orang lain belum tahu apa yang kamu pelajari.

<details>
<summary>Balik kartunya</summary>

| Yang kita ketahui tentang orang yang sama pada hari yang sama | Milik pribadi | Tunda dulu | Milik bersama |
| --- | ---: | ---: | ---: |
| Menurut B, orang ini punya kartu yang masih berlaku. | 4 | 0 | 0 |
| Namanya juga tidak ada di B. Mungkin masih ada daftar lain. | 0 | 4 | 0 |
| Tidak ada jawaban dari B. | 0 | 4 | 0 |
| Namanya juga tidak ada di B. Hanya ada dua daftar, yaitu A dan B. Keduanya lengkap dan memuat data terkini. | 0 | 0 | 4 |

Jawaban “**tidak**” benar untuk 3 baris pertama. Dari ketiganya, jawaban “**tunda dulu**” hanya benar untuk 2 baris. Coba masukkan kasus di baris terakhir ke dalam tes yang bisa dipakai orang lain. Hanya satu asumsi yang berubah dari baris kedua.

</details>

## Apakah B berhasil menyelesaikan masalah baru?

Di lembar lain, setiap huruf kini mewakili versi yang berbeda dari alat yang sama. P lolos pemeriksaan jumlah uang. R lolos pemeriksaan tanda terima. B lolos keduanya. Biarkan B seperti semula dan tutupi halaman-halaman sebelumnya.

| Halaman yang terlihat | Pemeriksaan yang berhasil dilewati B | Jika hanya melihat halaman-halaman ini, pemeriksaan mana yang pertama kali tercatat berhasil dilewati pada B? |
| --- | ---: | ---: |
| P → R → B | 2 | 0 |
| R → B | 2 | 1 |
| B | 2 | 2 |

Misalkan ada daftar terpisah yang menyebutkan urutan yang seharusnya, yaitu P, R, lalu B. Jika halaman P hilang, kita masih tahu bahwa R sudah lolos pemeriksaan tanda terima. Kapan pemeriksaan jumlah uang pertama kali berhasil dilewati **belum diketahui**. Daftar itu sendiri pun mungkin tidak lengkap.

❓ Bukti apa yang akan mengubah jawabanmu? [Tulis catatan](note.md) berisi pertanyaannya, halaman mana yang kamu tutupi, dan contoh kasus yang mengubah hasilnya.

[Kasus kartu](../../research/outcomes/harvest.test.ts) · [Kasus versi](../../research/outcomes/ledger.test.ts) · [Cara memeriksa daftar](../../research/outcomes/one-result.ts)

Coba ubah urutannya. Dalam pengujian kami, menukar 2 dari 21 lembar catatan memberikan hasil yang sama dalam seluruh 210 percobaan. Sekarang tukar tanggal yang tercatat untuk P dan B. B tetap lulus kedua pengujian, tetapi catatan paling awal yang lulus uji jumlah uang beralih dari P ke B.

Meski semua halaman ada, satu baris yang hilang bisa menutupi perbedaan pendapat. Cocokkan tiap catatan dengan salinan lama yang disimpan terpisah. Jika baris yang sama hilang di keduanya, pemeriksaan ini tidak bisa menemukannya.

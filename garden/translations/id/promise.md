# Apa yang kita janjikan?

[📚 Panduan membaca](guide.md) · [English](../../governance/bounties/promise.md) · [🌐 15](../README.md)

**🟡 Dua latihan di atas kertas** · [繁體中文](../../社區規則/當初答應多少.md) · [Draf inti](contract.md) · [Delapan kemungkinan hasil akhir](balance.md)

## Buku besar mencatat 5. Bukti penerimaan juga mencatat 5.

Buka [baris asli](../../research/conditions/eight.csv#L8) untuk `S4`. Tutupi angka yang menunjukkan jumlah yang harus dibayar. Menurut bukti penerimaan, 5 sudah masuk. Buku besar mengalokasikan 5 untuk pekerjaan ini. Apakah pembayarannya sudah lunas?

| Isi versi terdahulu | Jumlah yang harus dibayar menurut salinan | Jumlah yang diterima dan dialokasikan | Selisih pada salinan | Selisih terhadap jumlah dalam versi terdahulu |
| ---: | ---: | ---: | ---: | ---: |
| 10 | 10 | 5 | 5 | 5 |
| 10 | 5 | 5 | 0 | 5 |

Pada baris terakhir, hanya satu sel yang diubah. Bukti penerimaan masih cocok dengan pembayaran. Jumlah yang dijanjikan sudah berubah.

[Tiga belas bagian yang tercatat sebelumnya](../../research/conditions/agreed-shares.csv) berasal dari delapan contoh dalam versi yang tersimpan itu. [Alat pembanding](../../research/conditions/receipts.test.ts) memeriksa daftar asli, termasuk bagian yang tidak lagi tercantum di kedua lembar berikutnya. Alat ini juga bisa mendeteksi perubahan penerima atau sumber dana yang dilakukan di kedua salinan. Tabel lama itu sendiri sudah berupa contoh perhitungan. Salinan enam kolom pertamanya tidak membuktikan bahwa ada yang menyetujui ketentuan, uang benar-benar berpindah, atau perubahan sudah mendapat izin.

## Kotak itu berisi 30. Siapa yang bisa mengklaimnya?

Mulai latihan terpisah dengan kumpulan dana sebesar 100. Pilih satu huruf. Telusuri nomor perintah yang sama di [daftar perintah](../../governance/bounties/examples/orders.csv), [catatan transfer](../../governance/bounties/examples/movements.csv), dan [status untuk kasus itu](../../governance/bounties/examples/snapshots.csv). Periksa baris hasilnya di [ringkasan](../../governance/bounties/settlement-examples.csv). Selalu baca statusnya sebelum menganggap dana sudah diterima.

| Kasus | Dana yang masih ditahan | Penerimaan belum pasti | Sudah dikonfirmasi diterima oleh pemecah masalah | Apa lagi yang penting? |
| --- | ---: | ---: | ---: | --- |
| B | 30 | 0 | 70 | Tidak ada catatan bahwa sisa 30 sudah dikirim. |
| C | 0 | 30 | 70 | Kita masih memerlukan bukti bahwa dana sudah sampai. |
| D | 30 | 0 | 70 | Upaya terakhir gagal. Dana sebesar 30 itu kembali tercatat di sini. |
| F | 30 | 0 | 70 | Keputusan sebelumnya dibatalkan. Bukti penerimaan awal tetap berlaku. |

Jumlah total untuk B, D, dan F sama. Hanya [riwayat kasus](balance.md) yang menunjukkan keputusan mana yang berubah. Jika transfer terakhir tidak dicantumkan dalam kasus yang sudah selesai, angkanya juga bisa sama dengan B.

[Pemeriksaan di atas kertas](../../research/outcomes/box.test.ts) mencakup kedelapan kasus. Yang dibandingkan adalah versi ketentuan, jaringan, aset, sumber, tujuan, jumlah, kewenangan, dan ID transfer. Untuk pengembalian dana, telusuri 80 dan 20 hingga ke setoran asal masing-masing. Dalam contoh ini, hanya kumpulan dana tersebut yang digunakan untuk membayar. Komponen lain bisa membaca catatan pembayaran itu tanpa membayar lagi.

## Apa yang masih kurang?

Kedua latihan menggunakan catatan fiktif yang dibuat bersama. Tabel baru memuat contoh perintah yang mungkin diberikan, tanpa tanda tangan ataupun bukti persetujuan. Untuk memeriksa kasus nyata, kita memerlukan kesepakatan awal yang disimpan sebelum pekerjaan dimulai, revisi beserta persetujuannya, catatan bertanggal tentang peninjauan hasil dan kelayakan penerima, serta catatan terpisah atas semua transfer dalam cakupan yang sama. Simpan catatan pribadi di luar Git.

❓ Jika dua versi saling bertentangan, siapa yang bisa menunjukkan versi mana yang berlaku pada tanggal itu? Selama jawabannya belum ada, bantuan apa yang tetap bisa dimanfaatkan oleh orang yang menunggu? [Coba latihan tentang aset bersama.](access.md)

## 🟡 Dua acuan waktu dan dua persinggahan dana

**Kapan buktinya berubah?** Coba tempatkan bukti penerimaan yang sama sebelum peninjauan, lalu coba sesudahnya. Di akhir setiap baris, jumlah yang diterima sama-sama 100.

| Urutan kejadian | Hal yang bisa dipastikan dari bukti penerimaan | Apa yang berubah setelah peninjauan |
| --- | --- | --- |
| 70 masuk, lalu 30, lalu hasilnya dibatalkan | 100 masuk | Keputusan berubah belakangan. Simpan kedua tanggalnya. |
| 70 masuk, hasilnya dibatalkan, lalu 30 masuk | 100 masuk | Dalam contoh ini, sisa 30 dikirim meskipun keputusannya sudah berubah. Simpan juga bukti penerimaan itu. |

Di sini kita mengasumsikan bahwa pembayaran dilakukan dan bukti penerimaannya tiba pada tahap yang sama. Jika hanya bukti penerimaannya yang terlambat sampai, kita perlu mengetahui kapan pengiriman disetujui dan kapan dana dikirim sebelum menarik kesimpulan yang sama. Sanggahan yang diajukan belakangan tidak menunjukkan apa yang diketahui pengirim sebelumnya.

**Di mana uang itu berhenti?** Seorang pendukung mengirim 20 kepada perantara. Perantara mengirim 20 ke kumpulan dana. Hanya uang yang masuk ke kumpulan dana yang menambah saldo awal 80. Kini saldonya 100. Untuk mengakui kontribusi pendukung, kita juga perlu bukti yang menghubungkan kedua transfer tersebut. Jumlah yang sama saja tidak cukup untuk membuktikan kaitannya.

| Yang benar-benar tercatat masuk ke kumpulan dana | Total yang diterima kumpulan dana | Apa yang perlu diperiksa |
| --- | ---: | --- |
| Setelah 80 pertama, belum ada dana masuk lain yang terkonfirmasi | 80 | Apakah perantara mengirimkannya? |
| Dua salinan bukti untuk satu penerimaan sebesar 20 yang sudah dikonfirmasi | 100 | Hitung transfer itu satu kali saja. |
| Dua penerimaan terpisah, masing-masing sebesar 20 dan sudah dikonfirmasi | 120 | Simpan keduanya. Berapa yang terkait dengan kesepakatan ini? |

[Pemeriksaan tambahan](../../research/outcomes/box.test.ts) membandingkan riwayat peninjauan fiktif, izin sekali pakai, dan batas awal 100 dengan catatan kas. Pemeriksaan ini menandai usulan pembayaran berdasarkan keputusan yang sudah dibatalkan serta izin yang digunakan kembali. Kedua tahap transfer diperiksa secara terpisah. Latihan ini mengasumsikan satu kumpulan dana, satu bagian, dan tidak ada biaya. Latihan ini tidak bisa memverifikasi asal catatan, menunjukkan cara kerja layanan sungguhan, atau menentukan cara menangani setoran tambahan.

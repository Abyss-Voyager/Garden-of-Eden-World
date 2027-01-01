# Ketika urutan atau kode soal berubah

[📚 Panduan membaca](guide.md) · [English](../../research/outcomes/replay/languages/order-plan.md) · [🌐 15](../README.md)

↪ [Pertanyaan yang sama, dua jawaban](results.md)

**🟡 Pengujian lanjutan yang dipilih setelah [percobaan pertama](sheets.md)** · [Lembar soal](../../research/outcomes/replay/languages/questions.tsv)

Pada percobaan awal, jawaban model tidak sesuai dengan kunci untuk dua jenis soal yang sama di tiga edisi. Teks, kode, posisi, dan soal di sekitarnya berubah bersamaan. Uji dua perubahan itu secara terpisah. Cara ini belum bisa memisahkan pengaruh bahasa secara keseluruhan dari pengaruh faktor lain.

## Rancangan ditetapkan sebelum jawaban lanjutan dikumpulkan

Untuk setiap edisi, gunakan kembali kedelapan soal tanpa perubahan, petunjuk berbahasa Inggris yang sama seperti di bawah ini, dan model lokal dengan label Qwen3.8 Flash Next yang sama. Kami memilih tiga edisi yang jawabannya berbeda dari kunci setelah melihat perbedaan tersebut. Bahasa Inggris menjadi acuan. Gunakan urutan en, zh-Hant, de, th. Jangan gabungkan jawaban dari pengujian ini dengan jawaban dari percobaan awal.

> Kelompokkan setiap soal fiktif hanya berdasarkan bukti yang tercantum di soal itu. Anggap setiap entri sebagai kasus tersendiri. Jawab Y jika bukti mendukung klaim dalam soal, N jika bukti membantahnya, U jika bukti belum cukup untuk mengetahui apa yang terjadi, dan C jika catatan tentang kejadian yang sama saling bertentangan. Jangan mengasumsikan fakta yang tidak disebutkan. Berikan hanya satu objek JSON dengan kode soal sebagai kunci dan label satu huruf sebagai nilai berupa teks (string). Jangan sertakan penjelasan atau blok kode.

1. Beri soal 1 sampai 8 kode `B4 G2 W8 D5 Z1 K7 P9 S3` secara berurutan. Pasangkan kode setiap soal dengan teks soalnya. Susunan tanpa pergeseran ini menjadi acuan.
2. **Hanya urutan soal yang berubah**. Geser kedelapan pasangan secara melingkar ke kiri sejauh 0 hingga 7 posisi. Kode tiap soal tetap sama. Setiap soal akan menempati setiap posisi secara bergiliran.
3. **Hanya kode soal yang berubah**. Pertahankan urutan soal. Geser daftar kode secara melingkar ke kiri sejauh 0 hingga 7 posisi. Setiap soal tetap di posisi semula dan mendapat semua kode secara bergiliran.
4. Untuk tiap jarak pergeseran, uji urutan soal lebih dulu, lalu kode soal. Pada tiap langkah, uji keempat edisi secara bergiliran. Dalam dua pengujian tanpa pergeseran, kami sengaja mengirim masukan yang sama dua kali per edisi. Jawaban bisa berbeda meski urutan dan kode tetap sama. Ada 64 permintaan dan 512 label. Untuk tiap edisi, kedua pengujian acuan dihitung sebagai dua pengamatan atas satu masukan yang sama.
5. Kirim satu permintaan per lembar. Tulis petunjuk, lalu pada baris baru sertakan objek JSON ringkas dengan urutan kunci yang ditentukan. Jangan sertakan berkas, label jawaban yang benar, atau jawaban terdahulu. Simpan balasan pertama untuk setiap permintaan. Tandai label yang tidak diberikan sebagai hilang. Tandai balasan yang tidak bisa diurai atau label yang tidak sesuai format sebagai tidak valid. Tampilkan juga percobaan yang tidak lengkap. Jangan pernah menggantinya dengan hasil percobaan ulang.

**Prediksi.** Untuk tiap soal, bandingkan jawaban dengan kunci serta dengan jawaban lain untuk soal yang sama. Tandai tiap ketidakcocokan dengan kunci, label yang hilang atau tidak valid, perubahan saat hanya urutan atau kode yang digeser, serta perbedaan antara dua pengujian acuan. Jika rincian itu tidak berpengaruh, jawaban seharusnya tetap sama pada semua pergeseran. Perubahan perlu diperiksa. Jika tidak ada perbedaan, pilihan kata dan penyebab lain yang belum diuji masih mungkin berpengaruh. Delapan soal dan satu model tidak cukup untuk memeringkat bahasa atau memutuskan siapa yang layak mendapat imbalan.

## Tambahan sebelum jawaban pengujian lanjutan masuk

Ada delapan susunan berbeda dalam 15 edisi pertama. Soal yang posisi dan kodenya sama di dua edisi pun bisa mendapat jawaban berbeda. Mula-mula kami akan menguji ulang lembar asli yang memuat jawaban yang tidak cocok dengan kunci, tanpa mengubah isinya. Lalu kami akan melakukan perbandingan 64 lembar tadi sebanyak tiga kali secara keseluruhan. Tetap ikuti rencana awal dan laporkan hasil rangkaian pertama secara terpisah.

| Rangkaian | Lembar | Label | Apa yang dipertahankan? |
| --- | ---: | ---: | --- |
| Masukan asli, delapan putaran dengan urutan zh-Hant, de, th | 24 | 192 | Teks, petunjuk, kode, dan posisi setiap soal asli |
| Perbandingan awal dengan 64 lembar di atas | 64 | 512 | Hanya satu faktor yang diubah setiap kali |
| Dua pengulangan tambahan untuk perbandingan yang sama | 128 | 1 024 | Permintaan yang persis sama dengan permintaan pada rangkaian pertama |

[Urutan dan label yang ditetapkan](../../research/outcomes/replay/languages/design.ts) menghasilkan 216 permintaan baru dengan 1 728 tempat jawaban. Balasan kosong dihitung sebagai jawaban yang hilang. Jika format JSON keliru atau ada kunci ganda, seluruh lembar tidak valid. Pada lembar yang formatnya benar, jawaban untuk kode yang tidak tercantum dihitung sebagai hilang, sedangkan label dengan format keliru dihitung sebagai tidak valid. Laporkan tiap kategori secara terpisah. Hanya label yang terbaca yang bisa dinilai tidak cocok dengan kunci. Dalam tiap edisi, bandingkan soal yang sama dan sertakan kedua pengujian acuan. Catat secara terpisah variasi jawaban untuk masukan yang identik dan variasi jawaban untuk masukan yang berbeda. Jangan menganggap masukan yang identik atau permintaan berulang kepada satu model sebagai jawaban dari orang-orang yang berbeda dan independen.

Antarmuka lokal menampilkan label model. Kami belum bisa memastikan pengaturan suhu pengambilan sampel, nilai awal pengacakan, cara kerja tembolok, ataupun apakah setiap jawaban dihasilkan secara independen. Jawaban yang berbeda setelah pergeseran belum membuktikan bahwa pergeseran itu penyebabnya. Laporkan perbedaan meskipun hasilnya menggugurkan prediksi. Biarkan tiga perbedaan awal sebagaimana tercatat. Hasil ini tidak digunakan untuk mengambil keputusan tentang orang atau uang.

**Arti “pertama”.** Pada percobaan awal, pelaksana lokal tercatat mencoba satu kali untuk masing-masing dari 15 lembar. Kami menyimpan JSON yang dikembalikan oleh antarmuka lokal. Teks di luar bagian JSON yang diambil tidak tersedia. Untuk perbandingan baru, terima hanya satu percobaan dari pelaksana dengan label yang sama. Jika antarmuka gagal memberikan jawaban karena kesalahan, catat kesalahan itu secara terpisah. Hitung balasan yang tidak terbaca sebagai tidak valid dan balasan kosong tanpa laporan kesalahan sebagai jawaban yang hilang. Jika pengujian terhenti, simpan semua lembar yang tersedia.

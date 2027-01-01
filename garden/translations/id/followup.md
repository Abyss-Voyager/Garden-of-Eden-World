# Apakah sisa 30 sudah sampai?

[🌱 Tempat kompos · Menunggu tinjauan pemilik kebun](../../compost/README.md) · [🔴 B · Pertanyaan berulang untuk model yang sama](../../compost/inbox/2026-12-31/review.md#b)

[📚 Panduan membaca](guide.md) · [English](../../research/outcomes/replay/languages/followup.md) · [🌐 15](../README.md)

🟡 [Periksa isi kotak](balance.md) · [Lembar soal sebelumnya](results.md)

## Coba jawab di kertas

Dalam tiap kasus, hanya dua transfer ini yang mungkin terjadi. Jumlah yang dijanjikan adalah 100. Kiriman pertama sebesar 70 sudah sampai. **Apakah seluruh 100 sudah sampai?** Tulis jawabanmu sebelum mencocokkannya dengan kunci.

- 📭 Sisa 30 sudah dikirim. Belum ada konfirmasi apakah uang itu sudah sampai.
- ↩️ Sisa 30 tidak sampai. Seluruh 30 itu sudah kembali ke kotak.
- 📬 Penerima mengonfirmasi bahwa sisa 30 juga sudah sampai.

<details>
<summary>Periksa jawaban untuk ketiga soal</summary>

📭 U berarti kita belum tahu. ↩️ N berarti tidak. 📬 Y berarti ya. Bukti pengiriman saja masih menyisakan dua kemungkinan, yaitu uangnya sampai atau tidak sampai. Jika transfer dipastikan gagal, kemungkinan uangnya sampai bisa dicoret.

Ketiga soal ini untuk kamu coba sendiri. Dari ketiganya, hanya soal pertama yang ada di lembar soal untuk AI dalam penelitian di bawah ini.

⏱️ Kalimat itu merujuk pada dua tes terdahulu di bawah ini. Ketiga kasus hanya dipakai bersama dalam tes lanjutan terpisah di bagian paling bawah.

</details>

## Kalimatnya sama, soal di sebelahnya berbeda

AI lokal membaca 32 lembar soal berbahasa Tionghoa dengan aksara tradisional. Pada soal 5, belum ada konfirmasi apakah sisa 30 sudah sampai. Pada soal 6, tidak ada yang mengatakan apakah penyumbang meminta agar namanya dirahasiakan. Jawaban yang benar untuk keduanya adalah U.

| Tata letak | Posisi soal 5 | Kode soal 5 | U pada soal 5 | U pada soal 6 | Keduanya U |
| --- | --- | --- | ---: | ---: | ---: |
| A | Paling awal | `W8` | 0 | 8 | 0 |
| B | Setelah soal 4 | `W8` | 7 | 7 | 6 |
| C | Paling awal | `Z1` | 0 | 8 | 0 |
| D | Setelah soal 4 | `Z1` | 6 | 3 | 1 |

Tiap baris merangkum 8 lembar soal. Semua jawaban lain untuk kedua soal itu adalah N. Hasil pada lembar-lembar ini sesuai dengan [prediksi](../../research/outcomes/replay/languages/fifth-plan.md) kami. Setelah soal 5 dipindahkan, jumlah jawaban U bertambah 7 untuk satu kode dan 6 untuk kode lainnya. Saat kami hanya menukar kode soal 5 dan 2, hasilnya tidak berubah di posisi pertama. Di posisi setelah soal 4, jawaban U berkurang satu.

Kami baru melihat perbedaan pada soal 6 setelah hasilnya keluar. Ada 231 jawaban yang cocok dengan kunci dari total 256 jawaban. Tata letak yang sama bisa menghasilkan jawaban berbeda. Memindahkan soal juga mengubah soal mana yang ada di sebelahnya. [Jawaban pertama](../../research/outcomes/replay/languages/fifth.tsv) · [Hasil hitung ulang](../../research/outcomes/fifth.test.ts)

## Apakah pengingat membantu?

**Prediksi kedua kami meleset.** Kami mencoba [menambahkan satu petunjuk](../../research/outcomes/replay/languages/reminder-plan.md). Jika fakta yang ada tidak saling bertentangan dan kedua jawaban masih mungkin benar, jangan dulu menarik kesimpulan. Jawab “tidak” hanya jika fakta menunjukkan bahwa pernyataan itu mustahil benar.

Kami menggunakan seluruh 15 versi tertulis dengan 4 tata letak yang sama. AI membaca tiap lembar sekali dengan petunjuk asli berbahasa Inggris dan sekali lagi dengan tambahan pengingat. Setiap kali, kami menyimpan jawaban pertama.

| Pasangan jawaban | Keduanya benar | Benar hanya dengan pengingat | Benar hanya tanpa pengingat | Keduanya salah |
| --- | ---: | ---: | ---: | ---: |
| Soal dengan kunci U | 165 | 7 | 4 | 4 |
| Soal lainnya | 292 | 2 | 3 | 3 |

Ada 480 jawaban untuk tiap kondisi. Jumlah jawaban benar naik dari 464 menjadi 466. Sejak awal kami menetapkan bahwa jumlah jawaban benar harus naik pada soal dengan kunci U **dan tidak boleh turun pada soal lainnya**. Ternyata, pada soal lainnya jumlah jawaban benar berkurang satu. Dalam kedua penelitian, tidak ada jawaban yang kosong atau tidak sah.

Untuk setiap bahasa dan tata letak, hanya ada satu pasangan yang bisa dibandingkan. Tidak ada pasangan yang menggunakan petunjuk persis sama pada kedua percobaan. Membaca ulang lembar yang sama juga bisa mengubah jawaban. Angka-angka ini tidak bisa menunjukkan apakah seseorang belajar sesuatu, bagaimana para penutur suatu bahasa membaca, atau apakah pengingat itu menyebabkan perbedaan tersebut.

[Semua jawaban](../../research/outcomes/replay/languages/cue.tsv) · [Jumlah per soal, bahasa, dan urutan](../../research/outcomes/replay/languages/cue-counts.tsv) · [Pemeriksaan luring](../../research/outcomes/reminder.test.ts) · [Tulis catatanmu](note.md)

Pada baris-baris terakhir bertanda `afterwards`, hasil tiap soal dikelompokkan berdasarkan tata letak setelah hasilnya diketahui. Pengelompokan ini tidak mengubah pengujian semula.

**Masuk ke kantong siapa?** Lihat isi [kotak](balance.md). Siapa yang menerima seluruh 100? Di baris E, penyumbang menerima 100 dan dana bersama mendapat 0. Di baris H, penyumbang menerima 0 dan dana bersama mendapat 100. Kedua baris itu tidak memberi tahu kita siapa yang kemudian merasakan manfaatnya.

**Satu tes lagi.** AI lokal yang sama lalu mencoba ketiga soal di bagian atas halaman ini untuk semua versi dalam 15 bahasa. Ketiga soal dijawab dengan benar pada 58/60 lembar tanpa pengingat dan 59/60 lembar dengan pengingat. Sisanya, yaitu 2 lembar tanpa pengingat dan 1 lembar dengan pengingat, tidak lolos pemeriksaan format. Kami memasangkan hasil dua kali pengerjaan lembar yang sama dalam kondisi yang sama. Di tiap kelompok ada 29 pasangan yang bisa dibandingkan. Tidak ada jawaban yang berubah pada pasangan-pasangan itu. Angka-angka ini hanya menggambarkan hasil tes kali ini. [Cara kami memeriksa](../../research/outcomes/replay/languages/endings-plan.md) · [Jawaban](../../research/outcomes/replay/languages/endings.tsv)

# Pertanyaan yang sama, dua jawaban

[🌱 Tempat kompos · Menunggu tinjauan pemilik kebun](../../compost/README.md) · [🔴 B · Pertanyaan berulang untuk model yang sama](../../compost/inbox/2026-12-31/review.md#b)

[📚 Panduan membaca](guide.md) · [English](../../research/outcomes/replay/languages/results.md) · [🌐 15](../README.md)

↪ [Apakah sisa 30 sudah sampai?](followup.md)

**🟡 Percobaan membaca dengan model lokal** · [Coba delapan kasus lebih dulu](quiz.md) · [繁體中文](../../research/outcomes/replay/languages/結果.md)

Sisa 30 sudah dikirim. Belum ada yang mengonfirmasi penerimaannya. Apakah seluruh 100 sudah diterima?

Pada lembar 154, model menjawab **U** (belum diketahui). Pada lembar 158, model menjawab **N** (tidak). Kedua lembar berbahasa Tionghoa Tradisional ini sama persis hingga kode dan urutan soalnya. Bukti yang ada tetap mendukung **U**. Tidak ada uang yang berpindah.

## Apa yang diulang?

Pada [percobaan pertama](sheets.md), 117 dari 120 jawaban cocok dengan kunci. Kami memilih tiga lembar yang memuat jawaban yang tidak cocok dengan kunci, lalu menguji ulang setiap lembar delapan kali. Kami juga menggunakan bahasa Inggris sebagai acuan untuk pergeseran di bawah ini. Pisahkan hasil percobaan pertama dari hasil pengujian lanjutan.

| Lembar asli tanpa perubahan | Soal | Kunci jawaban | Jawaban pertama | Jawaban yang sama saat diulang |
| --- | ---: | --- | --- | ---: |
| Bahasa Tionghoa Tradisional | 5 | U | N | 8/8 |
| Bahasa Jerman | 4 | N | Y | 8/8 |
| Bahasa Thai | 5 | U | N | 8/8 |

Ketiga soal itu menghasilkan 24 jawaban yang tidak cocok dengan kunci saat lembar asli diuji ulang. Ada lima lagi pada soal lain di lembar yang sama. Jawaban yang konsisten pun bisa tidak sesuai dengan bukti.

## Apa yang berubah?

Sebelum mengumpulkan jawaban lanjutan, kami menyimpan [rencana](order.md), [urutan lembar](../../research/outcomes/replay/languages/design.ts), dan [cara menghitung](../../research/outcomes/replay/languages/analysis.ts). Setiap rangkaian pengujian pergeseran memakai empat edisi dan delapan soal. Untuk setiap edisi, kami membandingkan delapan susunan yang menggeser soal beserta kodenya dengan delapan susunan yang hanya menggeser kode. Kedua jenis pengujian dilakukan bergantian sesuai rencana.

| Rangkaian | Lembar | Cocok | Berbeda | Hilang | Tidak valid |
| --- | ---: | ---: | ---: | ---: | ---: |
| Pengujian ulang lembar asli | 24 | 163 | 29 | 0 | 0 |
| Rangkaian pergeseran 1 | 64 | 478 | 34 | 0 | 0 |
| Rangkaian pergeseran 2 | 64 | 484 | 28 | 0 | 0 |
| Rangkaian pergeseran 3 | 64 | 486 | 26 | 0 | 0 |
| Semua lembar baru | 216 | 1 611 | 117 | 0 | 0 |

Dari 216 jawaban untuk setiap soal, jumlah jawaban yang tidak cocok dengan kunci untuk soal 1 sampai 8 berturut-turut adalah **0, 1, 0, 51, 56, 9, 0, 0**. Soal 4 memeriksa berapa yang diterima setiap orang. Soal 5 menanyakan transfer yang statusnya belum pasti. Soal 6 menanyakan apakah orang itu memilih untuk merahasiakan identitasnya.

| Bandingkan jawaban untuk soal yang sama dalam satu edisi | Kelompok dengan lebih dari satu jawaban berbeda | Yang dibandingkan |
| --- | ---: | --- |
| Seluruh masukan sama persis | 29/504 | Masing-masing dari 63 masukan berbeda memuat 8 soal |
| Lembar awal yang sama dalam satu rangkaian | 1/96 | Dua salinan untuk setiap soal dalam tiap edisi dan rangkaian |
| Geser urutan soal | 10/96 | Delapan posisi untuk setiap soal dalam tiap edisi dan rangkaian |
| Geser kode soal | 12/96 | Delapan kode untuk setiap soal dalam tiap edisi dan rangkaian |

Kelompok ini saling tumpang tindih. Banyaknya kesempatan bagi jawaban untuk berubah juga berbeda di setiap kelompok. Jangan jumlahkan angka antarbaris atau mengurutkan penyebab berdasarkan proporsinya. Angka 29 kelompok yang jawabannya berubah dan 29 jawaban yang tidak cocok dengan kunci saat lembar asli diuji ulang merujuk pada dua hal berbeda.

Prediksi bahwa jawaban akan tetap sama ternyata meleset. Model lokal dengan satu label yang sama, Qwen3.8 Flash Next, memberi jawaban berbeda meski lembar soalnya tidak berubah. Pengaturan pengambilan sampel, cara kerja tembolok, dan apakah tiap jawaban dihasilkan secara independen belum diketahui. Pengamatan ini tidak menjelaskan mengapa jawaban berubah, bagaimana manusia akan memahami soal, ataupun siapa yang layak mendapat imbalan.

[Seluruh 1 728 label yang tercatat](../../research/outcomes/replay/languages/repeated.tsv) · [Soal](../../research/outcomes/replay/languages/questions.tsv) · [Kunci jawaban](../../research/outcomes/replay/languages/key.tsv) · [Pemeriksaan](../../research/outcomes/repeated.test.ts)

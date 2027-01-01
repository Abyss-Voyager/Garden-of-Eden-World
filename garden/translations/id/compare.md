# Apa yang luput jika kita hanya melihat totalnya?

[📚 Panduan membaca](guide.md) · [English](../../research/conditions/cross-check.md) · [🌐 15](../README.md)

↪ [Kalau dua baris bertukar tempat, bisakah bagian suatu proyek berubah?](replay.md)

[繁體中文](../../research/conditions/總數少說了什麼.md) · [Perbandingan pertama](recount.md) · [Sumber kajian](catalog.md)

**Jumlah masalah berkurang satu, tetapi jumlah uang bertambah. Bisakah satu baris yang hilang menjelaskan keduanya?**

## 1 · Hitung masalah dan tawaran imbalan secara terpisah

Kolom uang menjumlahkan nilai tawaran. “Paid” (dibayar) adalah label yang diberikan tim peneliti pada laporan masalah atau issue. Tabel ini tidak memuat bukti penerimaan pembayaran.

| Catatan Bountysource | Jumlah issue | Jumlah tawaran imbalan | Nilai tawaran dalam USD |
| --- | ---: | ---: | ---: |
| Ditutup dan sudah dibayar | 1 508 | 2 402 | 218 624 |
| Masih terbuka saat diperiksa | 1 308 | 2 125 | 146 435 |
| Ditutup dan belum dibayar | 692 | ? | 41 856 |
| Total ketiga kelompok | 3 508 | ? | 406 915 |
| Makalah, tabel 2 | 3 509 | 5 445 | 406 425 |

<details>
<summary>Bisakah kita mencocokkan kedua angka total itu?</summary>

Dalam [berkas data](https://github.com/SAILResearch/wip-18-jiayuan-bountysource-SupportMaterials/blob/c212ea43e2f1c3629b1b9976c74a0d8f5022f27d/data/bountysource_issue.csv), kami mengelompokkan `I_B_cnt` dan `I_B_total_value` menurut `Label`, lalu menghitung setiap issue yang berbeda satu kali. Data ini hanya mencakup dua baris pertama. Baris ketiga berasal dari [gambar 4](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=6) dan [bagian 8.1](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=12).

Dibandingkan dengan [tabel 2](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=5), gabungan ketiga kelompok memuat **satu issue lebih sedikit dan 490 dolar lebih banyak**. Menambahkan satu issue bernilai nol atau lebih tidak bisa membuat kedua angka total itu cocok sekaligus. Kami tidak memiliki rincian baris untuk kelompok yang datanya tidak tersedia ataupun catatan pencocokan antarversi. Dua tawaran imbalan bisa merujuk pada issue yang sama.

</details>

## 2 · Bisakah pembulatan menjelaskan kelebihan 0,04?

Total nilai [303 usulan yang ditampilkan](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json) adalah 500 000,04 OP. [Anggarannya](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml#L76-L79) sebesar 500 000 OP. Ada 220 usulan bernilai nol, 8 yang mencapai batas 25 000, dan 75 lainnya yang bernilai positif. Secara bawaan, [program alokasi](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/allocator.py#L33-L78) membulatkan angka di tiap baris hingga dua angka desimal. [Kode yang memanggil program itu](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/utils/process_models.py#L71-L89) mempertahankan pengaturan tersebut.

🟡 Bayangkan tiga daftar angka berbeda tepat sebelum pembulatan. Mulailah dari angka yang ditampilkan. Ikuti urutan berkas dan ubah hanya beberapa angka pertama dari 75 angka tadi. Setiap daftar rekaan berjumlah 500 000 sebelum pembulatan.

| Yang dikurangkan | Setelah pembulatan | Baris yang hasilnya berbeda dari angka yang ditampilkan |
| --- | ---: | ---: |
| 0,001 per baris untuk 40 baris | 500 000,04 | 0 |
| 0,004 per baris untuk 10 baris | 500 000,04 | 0 |
| 0,01 per baris untuk 4 baris | 500 000,00 | 4 |

Setelah pembulatan, dua daftar rekaan menghasilkan angka yang persis sama dengan tampilan di setiap baris. Ini menunjukkan satu kemungkinan penjelasan. [Berkas hasil yang ditampilkan](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/README.md#L228-L241) saja tidak mengungkap angka sebelum pembulatan, proses mana yang menghasilkan angka itu, ataupun jumlah yang benar-benar diterima seseorang.

🟡 **Bagaimana jika total sebelum pembulatan berbeda?** Dalam tiga percobaan pertama, kami sengaja mengurangi jumlah keseluruhan sebesar 0,04. Kini tiap angka dari 75 angka tadi boleh naik atau turun hingga 0,004, seperseribu setiap langkah. Biarkan semua baris lain tetap sama. Tampilan yang sama bisa berasal dari **601 total berbeda**, mulai dari 499 999,740 hingga 500 000,340. Misalnya, jika kita menambahkan 0,004 pada masing-masing dari 10 angka di antara 75 angka tadi, total sebelum pembulatan menjadi 500 000,08. Kami memeriksa setiap kemungkinan total dalam rentang terbatas ini. Hasilnya belum menunjukkan daftar mana yang benar-benar bisa dihasilkan oleh proses alokasi.

## 3 · Apakah rumah tangga yang sama mendapat ketiganya?

🟡 Di kebun buah kedua, yang diperiksa adalah akses, waktu, dan kualitas. Jumlah petak di bagian timur dan barat sama.

| Tempat | Akses | Waktu | Kualitas | Nilai terendah di baris ini |
| --- | ---: | ---: | ---: | ---: |
| Timur | 90% | 60% | 90% | 60% |
| Barat | 60% | 90% | 90% | 60% |
| Rata-rata tiap kolom dihitung lebih dulu | 75% | 75% | 90% | 75% |

Ambil nilai terendah di setiap baris, lalu hitung rata-rata kedua nilai tersebut. Hasilnya **60%**. Sekarang hitung rata-rata setiap kolom lebih dulu, lalu ambil nilai terendah. Hasilnya **75%**. Kedua hasil ini tidak menunjukkan petak mana yang memenuhi ketiga syarat sekaligus.

Dalam [tabel 2 dari kajian lain tentang air minum](https://pmc.ncbi.nlm.nih.gov/articles/PMC8454503/table/t2/), 25 dari 27 survei melaporkan ketiga kriteria. Dua survei tidak melaporkan ketersediaan air. Pada seluruh 25 survei tersebut, nilai minimum nasional di setiap baris lebih tinggi daripada perkiraan pada tingkat rumah tangga. Selisih antara angka perkiraan yang diterbitkan berkisar antara 0,9 dan 20 poin persentase. Pada 9 baris, bahkan jumlah sampel untuk kedua perkiraan itu berbeda.

Kami membandingkan angka yang tercetak. [Kajian itu](https://pmc.ncbi.nlm.nih.gov/articles/PMC8454503/) menggunakan pembobotan survei. Kami tidak menghitung ulang perkiraan gabungan, menguji signifikansi statistik, ataupun menyimpulkan siapa yang memiliki akses dalam [survei lain di India](recount.md).

## Coba periksa sendiri

Dengan membaca kode program alokasi, kita bisa melihat pada tahap mana pembulatan dilakukan. Pemeriksaan data publik di bawah ini menggunakan hasil dan pengaturan yang diterbitkan, tanpa menjalankan program alokasi. Pengujian luring memakai baris rekaan dan angka yang disalin dari makalah.

Dari direktori utama proyek, jalankan `bun test ./research/conditions/cross-check.test.ts` untuk [contoh luring](../../research/conditions/cross-check.test.ts). Jika dipilih, [pemeriksaan data publik](../../research/conditions/cross-check.ts) membaca empat berkas melalui jaringan. Pemeriksaan ini memverifikasi tiga masukan yang versinya sudah ditetapkan dan beberapa angka dari tabel survei. Angka yang dikutip dari makalah tentang sayembara masih perlu dicocokkan dengan halaman aslinya.

```sh
bun run research/conditions/cross-check.ts --fetch
```

❓ Jika Anda bisa meminta satu catatan tambahan, mana yang Anda pilih di antara daftar issue, angka sebelum pembulatan, dan hasil pengamatan tiap petak? Pertanyaan mana yang bisa dijawab dengan catatan itu?

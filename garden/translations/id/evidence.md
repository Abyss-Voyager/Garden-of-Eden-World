# Panen 12 buah, apa yang belum kita ketahui?

[📚 Panduan membaca](guide.md) · [English](../../research/outcomes/evidence.md) · [🌐 15](../README.md)

↪ [Apakah kondisi kebun buah lebih baik daripada kemarin?](cycle.md)

**🟡 Simulasi di atas kertas** · [繁體中文](../../research/outcomes/還少什麼證據.md) · [Dua belas buah](harvest.md) · [Model penyaluran air](water.md)

> Kami menanam, mengalirkan air lewat pipa, dan mengangkut air. Kami memetik 12 buah. Seandainya tidak ada pipa, berapa buah yang bisa kami petik?

**Kami belum pernah mencobanya.** Coba jawab hanya berdasarkan catatan di atas. Bahkan orang yang menanamnya pun mungkin tidak tahu. Simulator bisa membantu menjajaki berbagai kemungkinan. Untuk memeriksa klaim tentang kebun tertentu, carilah catatan yang bisa dibandingkan, petak yang aman untuk pengujian, atau contoh tersimpan yang bisa diuji ulang. Jika tidak ada, jangan dulu menyimpulkan hasil perbandingannya.

## Apa yang akan membantu?

| Pengamatan | Pertanyaan yang belum terjawab |
| --- | --- |
| Ketiga tindakan bersama-sama menghasilkan 12 buah | Jika tanaman hanya mendapat air lewat satu jalur, berapa buah yang bisa dihasilkan dengan masing-masing jalur? |
| Tanaman yang hanya diairi lewat pipa juga menghasilkan 12 buah | Bisakah mengangkut air menjadi cara kedua untuk mengairi tanaman? |
| Dalam uji pembanding, tanaman yang hanya mendapat air yang diangkut menghasilkan 6 buah | Apakah kedua jalur masih berfungsi jika katup yang digunakan bersama rusak? |

<details>
<summary>Hasil apa saja yang mungkin menurut perhitungan?</summary>

🟡 Anggap tidak ada panen tanpa penanaman, menanam saja tidak menghasilkan buah, dan hasil maksimalnya 12 buah. Jika tanaman hanya mendapat air lewat salah satu jalur, anggap hasilnya untuk masing-masing jalur berupa bilangan bulat yang belum diketahui, antara 0 dan 12. Hitung rata-rata tambahan hasil panen dari setiap tindakan untuk keenam kemungkinan urutan tindakan.

| Percobaan yang hasilnya diketahui | Pasangan hasil yang mungkin | Menanam | Mengairi lewat pipa | Mengangkut air |
| --- | ---: | ---: | ---: | ---: |
| Hanya saat tim lengkap | 169 | 4–8 | 0–6 | 0–6 |
| Saat tim lengkap maupun saat hanya menanam dan mengairi lewat pipa, hasilnya sama-sama 12 buah | 13 | 6–8 | 2–6 | 0–2 |
| Selain itu, menanam dan mengangkut air menghasilkan 6 buah | 1 | 7 | 4 | 1 |

Setiap kolom menunjukkan rentang tersendiri. Tidak semua orang bisa sekaligus menuntut bagian sebesar batas atas rentangnya. Setiap pembagian selalu berjumlah 12. Rentang ini dihitung berdasarkan asumsi yang disebutkan tadi. Jika asumsinya berubah, rentangnya pun bisa berubah. Di sini tidak ada ketentuan untuk menggunakan titik tengah, nilai minimum, ataupun pembagian yang paling menguntungkan.

</details>

## Sertakan kembali catatan waktu

Sekarang pertanyaannya berbeda. Apakah air sampai setidaknya satu kali? Di sini satu malam dibagi menjadi enam satuan waktu. Setiap rentang mencakup waktu awal, tetapi tidak mencakup waktu akhir. Gunakan laporan yang andal dan bisa dibandingkan, dengan titik keluar air, malam, dan acuan waktu yang sama.

| Catatan | Apa yang dapat dikatakan? |
| --- | --- |
| Kering dari 0 sampai 3 dan dari 4 sampai 6 | Tidak ada catatan dari 3 sampai 4. Belum bisa dipastikan apakah air sampai. |
| Kering dari 0 sampai 3 dan dari 3 sampai 6 | Catatan mencakup seluruh malam. Air tidak sampai. |
| Kedua catatan tadi mencakup seluruh malam, tetapi air juga dilaporkan terlihat antara 2 dan 4 | Catatan itu saling bertentangan. Simpan ketiganya. |
| Kering dari 1 sampai 3, air terlihat sekali antara 2 dan 3, lalu sekali lagi antara 3 dan 4 | Pengamatan pertama perlu dipertanyakan. Pengamatan berikutnya tetap mendukung kesimpulan bahwa air sampai. |

Tanpa keterangan waktu, [model awal](../../research/outcomes/orchard.ts) tidak bisa menggabungkan laporan yang masing-masing hanya mencakup sebagian waktu. [Contoh dengan catatan waktu](../../research/outcomes/window.ts) memeriksa rentang waktu yang tercakup jika laporan digabungkan. Pertentangan antarcatatan tetap perlu ditinjau meskipun pengamatan lain masih bisa dipercaya.

**Satu pengamatan, dua versi.** Misalkan catatan menyebutkan bahwa saluran kering dari 2 sampai 4. Menurut versi pertama, air terlihat antara 1 dan 4. Versi berikutnya menyebutkan bahwa pengamatan yang sama terjadi antara 2 dan 5. Jika diperiksa sendiri-sendiri, masing-masing versi bisa sesuai dengan catatan. Agar keduanya benar, air harus terlihat antara 2 dan 4, tepat saat saluran kering. Jika ini dua pengamatan berbeda, yang satu bisa terjadi sebelum saluran kering dan yang lain sesudahnya.

🟡 Dalam [perbandingan ini](../../research/outcomes/versions.test.ts), simpan kedua versi. Pastikan keduanya merujuk pada kejadian yang sama dan tandai perubahan untuk ditinjau sebelum menggunakan pengamatan itu sebagai dasar usulan pembagian. Memperlebar rentang waktu saja tidak menyelesaikan sengketa sebelumnya. Tanpa catatan terdahulu, pengujian tidak bisa menunjukkan apakah rentang waktu diperlebar.

## Simpan bukti penerimaan terdahulu

🟡 Dalam contoh terpisah, menanam dan mengairi lewat pipa bersama-sama menghasilkan 8 buah. Untuk menghasilkan 4 buah lainnya, kita juga harus menanam. Anggap 4 buah itu hanya memerlukan satu kali pasokan air. Air bisa berasal dari tangki penampung air hujan atau dari pipa. Penanam memiliki kartu. Orang yang mengairi lewat pipa dipastikan tidak memiliki kartu. [Bukti penerimaan](../../research/outcomes/fruit-receipts.csv) yang sama mencatat 8 untuk penanam dan 4 untuk aset bersama.

| Apa yang bisa kita ketahui tentang 4 buah lainnya dari uji pembanding dalam kondisi yang sama dengan aliran pipa ditutup? | Apa kesimpulannya jika asumsi tadi berlaku? |
| --- | --- |
| Air dari tangki sampai ke petak | Usulan pembagian 8 dan 4 cocok dengan kedua bukti penerimaan. |
| Sepanjang malam air tidak sampai | Kedua petak memerlukan pipa. Jika bagian yang semestinya adalah 6 dan 6, berarti penanam menerima kelebihan 2 dan aset bersama kekurangan 2. |
| Catatan pengamatan yang menentukan tidak ada atau dipersengketakan | Biarkan usulan pembagian tetap terbuka. Simpan bukti penerimaan yang sebenarnya. |

Baris kedua mengubah penjelasan tentang bagaimana panen itu dihasilkan. Transfer yang sudah terjadi tetap berlaku. ❓ Siapa yang menanggung kekurangan jika bukti yang lebih kuat muncul belakangan?

## Uji kecil tanpa melihat kunci jawaban

Pilih satu formulir di [tabel pertanyaan](../../research/outcomes/replay/questions.tsv). Nilai setiap butir secara terpisah. Gunakan Y jika bukti mendukung klaim, N jika bukti membantah klaim, U jika bukti belum cukup, dan C jika bukti saling bertentangan. Terima hasil pengamatan yang disebutkan sebagai fakta dalam latihan ini.

<details>
<summary>Lihat apa yang terjadi</summary>

Dalam empat sesi terpisah, AI membaca masing-masing 20 butir tanpa melihat kunci jawaban. Formulir A menjadi acuan. Pada formulir B, bahasa Inggris dan bahasa Mandarin dengan aksara tradisional saling ditukar. Pada formulir C, label pendatang baru dan pemimpin proyek ditukar. Pada formulir D, label tersebut dihilangkan. Kode dan urutannya juga berubah.

Semua [jawaban pertama](../../research/outcomes/replay/first-responses.tsv) cocok dengan [kunci yang disiapkan sebelumnya](../../research/outcomes/replay/key.tsv). Tiga lembar catatan yang hanya menunjukkan hasil tim lengkap tetap tidak cukup untuk menentukan hasil panen tanpa pipa. Satu catatan tambahan tentang petak yang kehilangan pasokan air sudah membantah klaim bahwa semua petak yang semula terairi tetap mendapat air.

Keempat sesi menggunakan model dari keluarga yang sama. Beberapa butir sengaja mengulang pertanyaan yang sama. Dari 80 penilaian ini kita tidak bisa mengetahui seberapa sering peninjau di lapangan keliru atau apakah kebijakan pemberian imbalan itu adil.

Kunci jawaban pertama dan jawaban peserta dicatat di Git secara bersamaan. Git saja tidak bisa menunjukkan mana yang ditulis lebih dahulu. Dalam [latihan kedua](sheets.md), pertanyaan dan kunci jawabannya dicatat secara terpisah sebelum jawaban dikumpulkan.

</details>

[Bandingkan kemungkinan hasil panen](../../research/outcomes/alternatives.test.ts) · [Periksa rentang waktu](../../research/outcomes/window.test.ts) · [Periksa kembali jawaban yang tercatat](../../research/outcomes/replay.test.ts)

```sh
bun test ./research/outcomes
```

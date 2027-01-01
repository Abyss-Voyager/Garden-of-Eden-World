# Kereta yang “dieksekusi” seperti program komputer

[📚 Panduan membaca](guide.md) · [English](../../integrations/word-check.md) · [🌐 15](../README.md)

↪ [Dua perbaikan, satu kereta api](two.md)

**🟡 Coba satu perubahan** · [繁體中文](../../integrations/火車和程式.md) · [Cara berkontribusi](CONTRIBUTING.md)

> Sebuah alat menerjemahkan “the train runs” (kereta beroperasi) dengan kata yang berarti “mengeksekusi” perintah komputer. Perbaiki terjemahan tentang kereta itu. Setelah diperbaiki, masih bisakah kita “menjalankan program”?

[Perbaikan OpenCC yang tersedia untuk umum](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde) mengubah tabel frasa untuk konversi teks bahasa Tionghoa. Dalam arah konversi ini, satu entri tambahan membuat frasa tentang kereta diproses sebagai satu kesatuan. Coba baris pertama dan perkirakan apa yang terjadi pada baris terakhir.

| Masukan | Sebelumnya | Setelah entri ditambahkan |
| --- | --- | --- |
| 列车运行 · kereta yang sedang beroperasi | 列車執行 | 列車運行 |
| 列车运行图 · diagram perjalanan kereta | 列車執行圖 | 列車運行圖 |
| 列车执行任务 · kereta yang menjalankan tugas | 列車執行任務 | 列車執行任務 |
| 运行程序 · menjalankan program | 執行程式 | 執行程式 |

**Apa yang berubah?** Baca [kamus versi terdahulu](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/data/dictionary/TWPhrases.txt#L786-L787), lalu [entri baru](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/data/dictionary/TWPhrases.txt#L134). Tabel lama memungkinkan pencocokan bagian yang lebih pendek di dalam frasa tentang kereta. Setelah entri ditambahkan, frasa yang lebih panjang diutamakan. Jika semua kemunculan kata itu diganti tanpa melihat konteks, baris ketiga juga akan berubah.

## Satu pengujian, tiga belas bagian

Kami menggunakan [masukan uji dan teks keluaran yang diharapkan](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/test/testcases/testcases.json#L2196-L2202) yang sama dalam tiga kali pengujian. Bandingkan ketiga belas bagian yang dipisahkan oleh spasi.

| Tabel mana? | Jumlah bagian yang cocok | Hasil untuk seluruh baris |
| --- | ---: | --- |
| Versi induk | 11 dari 13 | Gagal |
| Versi yang sudah diperbaiki | 13 dari 13 | Lulus |
| Versi perbaikan yang sama, dengan entri tersebut dinonaktifkan di memori | 11 dari 13 | Gagal |

Dua bagian pertama berubah. Kami menjalankan OpenCC 1.1.7 secara lokal dengan tahapan konversi biasa dan tabel frasa Taiwan dalam bentuk teks. Pola hasilnya sama, baik untuk seluruh baris maupun untuk tiap bagiannya. [Program pembaca sederhana](../../integrations/word-check.ts) hanya memeriksa kosakata dan arah konversi ini. Untuk contoh ini, program mengonversi sepuluh karakter dan memilih frasa terpanjang yang cocok, lalu menggunakan nilai pertama yang tercantum.

Di sini kita hanya memeriksa dampak satu entri tertentu dalam satu pengujian. Perubahan pada kamus untuk arah sebaliknya, dampak pada frasa dan versi lain, penggunaan di lapangan, serta besarnya imbalan perlu diperiksa secara terpisah. Tiga belas bagian dalam satu pengujian tidak berarti ada tiga belas pencapaian tersendiri.

<details>
<summary>Jalankan program pembaca sederhana</summary>

Jalankan perintah berikut dengan Bun dari direktori utama proyek. Tidak perlu memasang paket tambahan. Dua perintah pertama berjalan secara luring.

```sh
bun run integrations/word-check.ts
bun test ./integrations/word-check.test.ts
```

Perintah opsional berikut hanya membaca dua revisi yang sesuai dari tabel publik dan satu berkas uji. Perintah ini memeriksa sidik jari digital berkas sebelum membaca datanya dan tidak menjalankan kode unduhan. Pemeriksaan berhenti jika ada berkas yang tidak ditemukan, data berubah, atau hasilnya tidak sesuai dengan yang diharapkan.

```sh
bun run integrations/word-check.ts --fetch
```

</details>

❓ Bisakah Anda memberi contoh kalimat dalam bahasa Anda yang menggunakan kata yang cocok untuk mesin, tetapi terdengar janggal untuk kereta? Simpan satu contoh yang perlu diubah dan satu contoh lain yang harus tetap sama.

## Siapa yang menentukan jawabannya?

[Laporan masalah #1313](https://github.com/BYVoid/OpenCC/issues/1313) dibuka pada 2026-06-14. Teks yang ada sekarang mempersoalkan perubahan `列車運行` menjadi `列車執行`. Pembaruannya tercatat pada 2026-11-12, sebelum [usulan perbaikan](https://github.com/BYVoid/OpenCC/pull/1550) diajukan pada 2026-12-18. Akun yang digunakan untuk laporan dan usulan itu berbeda. Dari situ kita belum bisa mengetahui siapa yang mengendalikan kedua akun tersebut atau kapan tepatnya kalimat ini ditulis. [Taiwan Railways, Maret 2024, butir 3604](https://tip.railway.gov.tw/tra-tip-web/tip/file/bea9bea6-4196-4fda-b04f-60012c32a06f#page=34) juga menggunakan frasa itu. Ini menunjukkan penggunaannya dalam satu konteks.

| Apa yang sudah tercatat? | Sebelumnya | Sesudah |
| --- | ---: | ---: |
| [Sepuluh bagian awal](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/test/testcases/testcases.json#L2196-L2202) | 10/10 | 10/10 |
| Bagian baru pertama, yaitu frasa tentang kereta yang dipersoalkan sebelumnya | 0/1 | 1/1 |
| Dua bagian baru lainnya disertakan bersama usulan perbaikan | 1/2 | 2/2 |

Pengujian lama belum mencakup kasus kereta. Laporan itu menunjukkan letak masalahnya, sedangkan rincian tiga pasangan baru untuk masukan dan keluaran uji disertakan bersama perubahan tersebut. Menghitung kembali hasil versi lama dengan entri itu dinonaktifkan hanya mengulangi perbandingan. Hasil pengujian dan kunci jawaban bisa saja cocok meskipun keduanya keliru. [Bandingkan kedua berkas uji](../../integrations/key-history.ts) dengan `bun run integrations/key-history.ts --fetch`. Alat itu memeriksa kedua tabel dan kedua berkas uji sebagai data.

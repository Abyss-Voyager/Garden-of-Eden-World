# Jadwal kereta api dan program komputer

[📚 Panduan membaca](guide.md) · [English](../../integrations/packed.md) · [🌐 15](../README.md)

🟡 [Tiga entri C, D, dan E](other.md) · [Delapan hasil pengamatan yang disimpan](../../integrations/engine-words.csv)

Bagaimana sebaiknya kita menulis bagian akhir `运行时间`? [Sebuah dokumen perkeretaapian](https://tip.railway.gov.tw/tra-tip-web/tip/file/2047d45a-bc59-4ae4-b30a-2e6c99e1811c#page=1) memakai `運行時間` untuk menyebut perjalanan yang sudah dijadwalkan. [Sebuah buku pelajaran pemrograman](https://jmj.cmgsh.tp.edu.tw/files/AP325_v1.4.pdf#page=19) memakai `執行時間` untuk menyatakan waktu yang dibutuhkan untuk menjalankan program. Keduanya adalah contoh pemakaian kata. Contoh seperti ini tidak bisa dianggap sebagai suara dukungan untuk suatu kamus.

## Ubah satu jawaban dan biarkan semua hasil tetap sama

Pada bagian 14, kita tidak tahu kalimat lengkap yang memuat ungkapan itu. Di kolom kanan, kami mencoba memakai ungkapan dari dokumen perkeretaapian sebagai pengganti jawaban OpenCC. Dengan begitu, kami membuat sendiri kunci jawaban kedua.

| Entri yang terlihat | OpenCC | Ungkapan dari dokumen perkeretaapian untuk bagian 14 |
| --- | ---: | ---: |
| — | 14 | 13 |
| C | 24 | 23 |
| D | 14 | 15 |
| CD | 23 | 24 |
| E | 13 | 13 |
| CE | 23 | 23 |
| DE | 14 | 15 |
| CDE | 23 | 24 |

Baca kedua kolom dari atas ke bawah. Di sebelah kiri, dengan C saja, hasil untuk semua 24 bagian cocok dengan kunci jawaban. Di sebelah kanan, baik dengan CD maupun CDE, hasil untuk semua 24 bagian cocok. Program menghasilkan teks yang persis sama untuk kedua kolom. Kami hanya mengubah pertanyaan yang kami ajukan tentang teks itu.

Lalu kami mengolah contoh di atas menjadi dua masukan tambahan, `列车在同区间排定之运行时间` dan `程式的运行时间`, dan mencobanya. Kami hanya memeriksa bagian akhirnya. Dari delapan pengaturan, empat menghasilkan ungkapan yang sama dengan dokumen perkeretaapian dan dua menghasilkan ungkapan yang sama dengan buku pemrograman. Tidak ada yang cocok dengan keduanya. Dua pemeriksaan ini tidak termasuk dalam 24 bagian tadi.

## Salinan mana yang kami periksa?

Kami menelusuri kode dari [konstruktor bawaan](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/src/opencc.rs#L109-L116) hingga [kode yang memuat data](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/src/dictionary_lib/dictionary_maxlength.rs#L188-L225). Dalam tabel frasa Taiwan yang disertakan dalam paket program, semua 1 277 kunci pencarian beserta pilihan pertama untuk setiap kunci cocok dengan isi berkas teks. [Pengujian lain](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/tests/test_dictionay_maxlength_roundtrip.rs#L106-L111) merujuk pada berkas berbeda dengan nama yang sama. Tabelnya memuat 849 kunci dan tidak memuat satu pun dari ketiga entri tadi.

❓ Kami mencari contoh tentang kereta api atau waktu di 11 berkas Rust yang berada langsung di dalam folder [tests](https://github.com/laisuk/opencc-fmmseg/tree/7c1af3cafd3092a27328337191ae475e012b2824/tests). Kami tidak menemukan rangkaian karakter yang persis sama dengan `車運行` atau `運行時間`, baik dalam aksara Tionghoa sederhana maupun tradisional. [Dua pengujian di folder itu](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/tests/test_opencc_fmmseg.rs#L63-L79) memeriksa kata-kata lain. Kami bisa memastikan entri apa saja yang disertakan dalam versi kode sumber ini. Kami belum tahu apakah pembaca tertentu menggunakannya atau merasakan manfaatnya.

[Baris-baris yang disimpan](../../integrations/engine-words.csv) berasal dari OpenCC `1.1.7+ds1-1ubuntu0.1` di komputer kami. Kami hanya mengubah tabel frasa Taiwan di `s2twp`. Urutan setiap bagian tetap seperti semula dan tiap Y menandai hasil yang cocok dengan kunci jawaban. Kami mengonversi bagian awal tiap teks secara terpisah. Dua kolom terakhir menyimpan bagian akhir yang mengikuti hasil konversi bagian awal tadi. [Pengujian luring](../../integrations/packed.test.ts) membaca hasil pengamatan ini. [Perbandingan opsional](../../integrations/packed.ts) membaca empat berkas data publik yang sudah ditentukan dan memeriksa 24 bagian dengan program pencocokan sederhana buatan kami. Kedua perintah tersebut tidak menjalankan ulang mesin konversi di komputer kami ataupun program dari proyek lain itu.

```sh
bun test ./integrations/packed.test.ts
bun integrations/packed.ts --fetch
```

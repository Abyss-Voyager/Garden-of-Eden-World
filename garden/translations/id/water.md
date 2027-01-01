# Sumber daya

[📚 Panduan membaca](guide.md) · [English](../../trees/resources/README.md) · [🌐 15](../README.md)

[Taman Eden](README.md) · [繁體中文](../zh-Hant/README.md) · [Filsafat](causes.md)

## Apa yang bisa mengubah hasil?

🟡 Bayangkan sebuah kebun buah. Air harus sampai di titik keluar yang ditandai paling lambat saat fajar. Anggap pompa hanya bisa bekerja jika ada listrik. Tangki penuh yang letaknya lebih tinggi bisa mengalirkan air ke titik itu tanpa bantuan pompa. Kedua jalur melewati katup yang sama. Alat ukur yang akurat atau saksi independen bisa memberi tahu kita apakah air sampai dalam rentang waktu tersebut.

Anggap setiap baris sebagai percobaan terpisah. Dalam model ini, pengamat yang aktif memantau sepanjang rentang waktu yang ditentukan. Pada setiap percobaan, yang diubah hanya hal yang tercantum di kolom tengah.

| Kondisi tetap | Perubahan | Apa yang dapat kita periksa? |
| --- | --- | --- |
| Tangki kosong, katup terbuka, listrik tersedia, hanya ada alat ukur | Nyalakan pompa | Semula kering, lalu air mengalir. |
| Tangki penuh, katup terbuka, listrik tersedia, hanya ada alat ukur | Nyalakan pompa | Air mengalir sebelum dan sesudah perubahan. |
| Tangki kosong, katup terbuka, tanpa listrik, hanya ada alat ukur | Nyalakan pompa | Tetap kering sebelum dan sesudah perubahan. |
| Tangki penuh, pompa mendapat aliran listrik dan bekerja, hanya ada alat ukur | Tutup katup yang digunakan kedua jalur | Semula air mengalir, lalu saluran kering. |
| Tangki kosong, katup terbuka, pompa mendapat aliran listrik dan bekerja, tanpa saksi | Lepas alat ukur | Semula air diketahui mengalir. Setelah itu, pengamat tidak bisa memastikan apakah air mengalir. |
| Tangki kosong, katup terbuka, pompa mendapat aliran listrik dan bekerja, tanpa alat ukur | Tambahkan saksi | Semula tidak diketahui apakah air mengalir. Kini alirannya bisa dipastikan, padahal aliran air itu sendiri tidak berubah. |

**Pemeriksaan bukti secara terpisah.** Di luar model ini, melihat saluran kering sesaat saja belum cukup untuk memastikan apakah air sampai. Satu pengamatan yang andal bahwa air mengalir dalam rentang waktu itu membuktikan bahwa air sampai setidaknya sekali. Jika laporan lain menyatakan bahwa air tidak mengalir sepanjang rentang waktu yang sama, kedua klaim itu bertentangan. Contoh dalam [pengujian](../../research/outcomes/orchard.test.ts) tetap menampilkan pertentangan tersebut. Kasus tambahan ini berada di luar 64 kombinasi dalam model.

🟡 [Sertakan catatan waktu](evidence.md) untuk melihat kapan dua pengamatan yang menunjukkan saluran kering bisa mencakup seluruh malam.

## Ulangi percobaan dalam benak Anda

[Model ini](../../research/outcomes/orchard.ts) menelusuri seluruh 64 kombinasi dari enam sakelar yang bisa dinyalakan atau dimatikan. Kasus yang hanya berbeda pada satu sakelar dipasangkan sehingga ada 32 perbandingan untuk setiap sakelar. Hasilnya bergantung pada asumsi tadi. Kita belum tahu seberapa sering setiap keadaan itu terjadi di kebun buah sungguhan.

Jalankan perintah berikut dari direktori utama proyek dengan Bun. Perintah ini membaca contoh lokal tanpa memerlukan paket eksternal.

```sh
bun run research/outcomes/orchard.ts
bun test ./research/outcomes ./integrations
```

[Contoh perangkat lunak](software.md) menggunakan dua sumber daya berbeda. Daftar kontribusi menjawab pertanyaan tentang peran yang tercatat. Graf dependensi menjawab pertanyaan tentang hubungan antarpaket. Untuk menguji apakah perilaku perangkat lunak berubah, kita harus menjalankan fungsi terkait dalam kondisi yang sebanding.

❓ Kedua jalur dalam model ini bergantung pada katup yang sama. Pengamatan apa yang bisa menunjukkan bahwa jalur yang tampaknya bisa menjadi cadangan ternyata bisa gagal karena kerusakan di titik yang sama?

[Apa yang dianggap sebagai hasil?](outcomes.md) · [繁中原稿](../../六棵樹/資源樹/README.md)

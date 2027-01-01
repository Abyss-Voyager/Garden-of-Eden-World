# 🪄 Kemurahan hati seorang pemimpin dimulai dengan membuka pembukuan

[📚 Panduan membaca](guide.md) · [English](../../governance/developer-rewards/ledger/README.md) · [🌐 15](../README.md)

↪ [Apa yang kita janjikan?](promise.md)

[🟡 Kapan satu bukti pembayaran bisa mendukung dua catatan?](receipts.md)

[繁體中文](../../governance/developer-rewards/ledger/帳本.md) · [Telusuri entri](../../governance/developer-rewards/ledger/entries.csv) · [Coba buku kerja dalam bahasa Tionghoa Tradisional](../../governance/developer-rewards/伊甸園項目帳本.xlsx) · [Draf imbalan untuk pengembang](work.md)

Pemimpin proyek mengendalikan dompet dan memilih untuk memperlihatkan ke mana uang mengalir. Jumlah yang diambil pemimpin dan jumlah yang masih ditunggu seorang kontributor tercantum di halaman yang sama.

**🟡 Contoh perhitungan · Peta untuk pendatang baru · November 2026** · Satuan fiktif. Saldo awal nol.

| Diterima | Dikeluarkan | Saldo dompet | Masih harus dibayarkan kepada para kontributor |
| ---: | ---: | ---: | ---: |
| **1 000** | **400** | **600** | **30** |

## Ke mana perginya 1 000 itu?

Seorang sponsor mengirim 600 (L01) dan pekerjaan pemeliharaan menghasilkan 400 (L08). Dana tambahan sebesar 300 (L02) yang dijanjikan belum masuk.

| Tujuan | Jumlah | Entri |
| --- | ---: | --- |
| 🍎 Dua orang yang menemukan dan mengatasi masalah | 30 + 70 | L11, L12 |
| 🪄 Pemimpin proyek | 40 | L16 |
| 🌳 Aset bersama | 120 | L14 |
| 🛠️ Pengujian untuk rilis berikutnya | 50 | L13 |
| Layanan pengujian dan biaya pemrosesan pembayaran | 80 + 10 | L07, L09 |
| Masih ada di dalam dompet | **600** | Laba belum diketahui |

## Bagaimana saldo dompet bisa cocok dengan pembukuan padahal masih ada 30 yang harus dibayarkan kepada seseorang?

Buka [daftar entri](../../governance/developer-rewards/ledger/entries.csv), lalu ketik `A16` di [kotak pencarian di atas tabel](https://docs.github.com/en/repositories/working-with-files/using-files/working-with-non-code-files#searching-data). Hanya dua baris yang akan terlihat. Satu mencatat kesepakatan, satu lagi mencatat pembayaran.

| Kontribusi | Bagian yang disepakati | Pembayaran yang tercatat | Belum dibayar |
| --- | ---: | ---: | ---: |
| Menemukan masalahnya | 30 (A15) | 30 (L11) | 0 |
| Memperbaiki peta | 100 (A16) | 70 (L12) | **30** |

Buku besar tidak menjelaskan penyebab selisih itu. Dana sebesar 120 yang masuk ke aset bersama tidak boleh digunakan untuk menutup kekurangan 30. Jika pemimpin membagikan uang yang sebenarnya boleh ia simpan, catat pemberian itu secara terpisah. Dalam contoh ini, tidak ada pemberian semacam itu yang tercatat bulan ini.

**Siapa yang mendapat manfaat dari aset bersama?** L15 menunjukkan bahwa satu tim uji coba menggunakan satu set bahan yang dipakai bersama. Bukti yang ada belum menunjukkan bahwa bahan tersebut dibayar dengan dana sebesar 120 yang tercatat di L14.

## 🟡 Bagaimana blockchain bisa membantu

Bayangkan memeriksa pembayaran 70 yang sama di L12 dari tiga sudut pandang.

| Siapa yang memeriksa? | Apa yang bisa mereka verifikasi? |
| --- | --- |
| 📖 Seorang pembaca | A16 mencatat kesepakatan untuk membayar 100 atas perbaikan peta. L12 mencatat pembayaran sebesar 70 untuk memenuhi sebagian dari kesepakatan itu. |
| 🔗 Seorang pengamat jaringan | Untuk pembayaran di blockchain, gunakan informasi jaringan dan ID transaksi untuk memeriksa [status transfer](https://ethereum.org/developers/docs/data-and-analytics/block-explorers/), aset, jumlah, dan alamat penerima. Jika satu transaksi memuat beberapa transfer, tentukan transfer mana yang dimaksud. |
| 🙋 Penerima | Penerima bisa mengonfirmasi sendiri bahwa pembayaran 70 itu terkait dengan kesepakatan ini atau melaporkan ketidaksesuaian. Biarkan status konfirmasi tertunda sampai penerima menanggapi. |

Hitung pembayaran itu hanya sekali meskipun muncul di ketiga catatan. Pembayaran di luar blockchain bisa dicocokkan dengan bukti pembayaran. Transfer saja tidak bisa membuktikan bahwa pembagian sudah adil atau mengungkap seluruh pendapatan yang tidak dilaporkan.

🟡 Untuk tampilan publik kelak, mulailah dengan angka total dan rujukan yang sudah diizinkan untuk dipublikasikan. Simpan data pribadi, bukti pembayaran asli, dan pemetaan identitas di luar repositori. Tambahkan koreksi yang merujuk ke entri asli.

❓ Detail mana yang bisa dilihat semua orang? Mana yang hanya boleh diperiksa oleh pihak-pihak terkait?

Halaman dan tabel ini merangkum 19 entri fiktif dari buku kerja versi 0.2. Mengedit salinan yang diunduh tidak mengubah halaman ini. Tidak ada dompet yang terhubung, tidak ada data yang ditulis ke blockchain, dan tidak ada pembayaran yang dilakukan.

# Anda memesan dua jam. Berapa lama yang bisa Anda gunakan?

[📚 Panduan membaca](guide.md) · [English](../../governance/bounties/compute.md) · [🌐 15](../README.md)

**🟡 Latihan di atas kertas** · [繁體中文](../../社區規則/算力借到了嗎.md) · [Sayembara](bounty.md) · [Draf inti](contract.md)

> Dalam contoh ini, token yang belum terpakai baru bisa digunakan kembali setelah pembatalan dikonfirmasi. Jika 15 U sudah diterima dan status pesanan penggunaan perangkat masih belum jelas, 50 token tersedia, 20 dicadangkan, dan 30 dibakar.

Seorang pemecah masalah sudah menerima 100 token untuk satu hasil yang terverifikasi. Latihan ini dimulai setelah pembayaran itu. Simpan 50 token. Cadangkan 30 token untuk ditukar dengan 15 U dan 20 token untuk ditukar dengan 120 menit penggunaan GPU yang sudah ditentukan. Di sini U berarti USDT. Penyedia layanan dan sponsor menawarkan sumber daya masing-masing secara terpisah. Keduanya berasal dari luar aset bersama yang dilindungi. Latihan ini tidak menerbitkan token, membuat pesanan, menetapkan harga, ataupun memberikan jaminan.

## Saldo sama, pilihan berbeda

| Kasus | Apa yang terjadi? | Tersedia | Dicadangkan | Dibakar |
| --- | --- | ---: | ---: | ---: |
| A | Kedua pesanan sudah dipenuhi | 50 | 0 | 50 |
| B | U sudah diterima. Pesanan penggunaan GPU sudah dibatalkan. | 70 | 0 | 30 |
| C | U sudah diterima. Status pesanan penggunaan GPU masih belum pasti. | 50 | 20 | 30 |
| D | U sudah diterima. Pengamatan hanya mencakup 60 dari 120 menit dalam satu pesanan. | 50 | 20 | 30 |
| E | U sudah diterima. Ada dua pesanan terpisah, masing-masing untuk satu jam. Pemenuhan pesanan jam pertama sudah dikonfirmasi. Status pesanan jam kedua masih belum pasti. | 50 | 10 | 40 |
| F | Sama seperti E, tetapi pesanan untuk jam kedua sudah dibatalkan | 60 | 0 | 40 |
| G | Kedua pesanan sudah dibatalkan | 100 | 0 | 0 |
| H | Kedua pesanan masih menunggu kepastian | 50 | 50 | 0 |
| I | U sudah diterima. Laporan tentang 120 menit itu masih menunggu peninjauan. | 50 | 20 | 30 |

**Bisakah Anda menawarkan 70 token untuk masalah baru?** Bandingkan B dan C. Dalam kedua kasus, 70 token itu masih ada. Di C, memakai seluruh 70 token berarti menjanjikan 20 token yang sama dua kali.

🟡 Baca [catatan pesanan](../../governance/bounties/examples/resource-orders.csv) satu per satu menurut huruf penanda kasus. Sejak awal, pengaturan di D dan E berbeda. Di D ada satu pesanan untuk 120 menit. Di E dan F ada dua pesanan terpisah, masing-masing untuk 60 menit. Dalam contoh ini, seluruh token untuk pesanan yang statusnya belum pasti tetap dicadangkan. Pembatalan berarti pelepasan cadangan sudah dikonfirmasi dan tidak ada yang diterima dari pesanan itu. Dalam latihan ini, konfirmasi bahwa pesanan telah dipenuhi juga berarti pembakaran token yang terkait sudah selesai.

Dalam [pemeriksaan luring](../../research/outcomes/resource-orders.test.ts), jumlah token yang tersedia, dicadangkan, dan dibakar selalu sama dengan 100 token. Tanda tanya berarti tidak ada data pengamatan. Tanda pisah berarti tidak ada bukti penerimaan. Setiap kasus berdiri sendiri. Pemeriksaan ini mengasumsikan satu bukti penerimaan untuk setiap pesanan yang sudah dipenuhi. Pemeriksaan ini tidak memverifikasi pemakaian sebenarnya atau menentukan siapa yang boleh mengonfirmasi bahwa pesanan sudah dipenuhi.

## Apa pekerjaannya?

🟡 **Perhatikan awal dan akhir satu jam itu.** Seorang pendatang baru tidak bisa memulai latihan tanpa perangkat. Kini catatan perangkat menunjukkan 60 menit. Tutupi kolom terakhir dan coba bedakan ketiga kasus itu.

| Catatan perangkat | Apa yang dijanjikan? | Apa yang ditunjukkan catatan peserta latihan? |
| --- | --- | --- |
| 60 menit | Menyelesaikan latihan pertama | Latihan yang sama kini bisa diselesaikan dan hasilnya lolos pemeriksaan yang disepakati. |
| 60 menit | Menyelesaikan latihan pertama | Latihan masih terhenti pada langkah yang sama. |
| 60 menit | Menyelesaikan latihan pertama | Tidak ada hasil yang tercatat. |

Ketiga catatan peserta mendukung kesimpulan yang berbeda tentang tugas tersebut. Dalam ketiga kasus itu, penyedia perangkat mungkin saja sudah memenuhi janji terpisah untuk menyediakan akses. Tautkan catatan perangkat dengan catatan peserta. Jaga kerahasiaan data pribadi peserta. Satu latihan yang berhasil dihitung satu kali saja.

| Janji | Bukti apa yang bisa membantu kita memeriksanya? |
| --- | --- |
| Mengatasi masalah | Ulangi pengujian yang sebelumnya gagal. Waktu pemakaian mesin yang lebih lama tidak menambah pengakuan atas kontribusi. |
| Menyediakan akses eksklusif selama satu jam | Periksa perangkat, waktu, akses, dan pesanan lain. Dua pesanan akses eksklusif untuk perangkat yang sama pada jam yang sama saling bertentangan. |
| Menyelesaikan tugas yang disepakati | Periksa keluaran yang sudah ditentukan. Lama pemakaian saja belum cukup untuk menjawabnya. |

Satu perangkat juga bisa dipakai bersama jika disepakati. Dua label pada perangkat itu tidak membuktikan adanya dua jam akses eksklusif. [NVIDIA](https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-sharing.html) menjelaskan mengapa menambah permintaan untuk berbagi waktu penggunaan tidak menjamin daya komputasi bertambah secara sebanding. [Slurm](https://slurm.schedmd.com/gres.html) menjelaskan konfigurasi yang tidak mencatat tingkat pemakaian GPU pada perangkat MIG. Tanpa data pengamatan, pemakaian mungkin tidak diketahui. [Akash](https://akash.network/docs/learn/core-concepts/deployments/) membedakan tahap penyewaan, pengiriman spesifikasi beban kerja, dan tahap menjalankan kontainer. Dalam latihan ini, kami tidak terhubung ke layanan mana pun di atas.

❓ Apakah yang dijanjikan berupa akses, pemakaian nyata, atau tugas yang selesai? Apa yang bisa dihitung jika pekerjaan terhenti di tengah jalan? Siapa yang boleh melepaskan cadangan token dan kapan? [Coba latihan bengkel bersama.](access.md)

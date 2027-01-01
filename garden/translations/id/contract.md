# Satu kontrak pintar inti untuk Taman Eden

[📚 Panduan membaca](guide.md) · [English](../../governance/core-contract.md) · [🌐 15](../README.md)

↪ [Apa yang kita janjikan?](promise.md) · [Anda memesan dua jam. Berapa lama yang bisa Anda gunakan?](compute.md) · [Satu alat. Berapa masalah yang berhasil diselesaikannya?](one.md)

[🟡 Rumus singkat mengasumsikan status semua transfer sudah jelas. Contoh terpisah membahas dana yang masih dalam perjalanan.](balance.md)

**🟡 Draf diskusi 0.1** · [繁體中文](../../社區規則/伊甸園核心智能合約草案.md) · [Sayembara](bounty.md) · [Enam pohon](matrix.md) · [Buku besar](ledger.md)

> **Seseorang sudah menerima 70 dari 100 token. Berapa yang boleh dibayarkan berikutnya?** Paling banyak 30. Jika sisanya disengketakan, tunda semua pembayaran lanjutan sampai sengketa selesai.

Bayangkan sebuah kotak yang dilengkapi gembok dan buku kuitansi. Kotak ini bisa menghitung isinya. Seseorang tetap harus memeriksa apakah air sampai ke kebun buah. Dokumen ini menguraikan salah satu rancangan yang mungkin diterapkan. Belum ada kontrak, dompet, token, ataupun pembayaran yang diaktifkan.

## Siapa melakukan apa?

| Di mana | Tanggung jawab | Hal yang tidak bisa memicu pembayaran dengan sendirinya |
| --- | --- | --- |
| GitHub | Nyatakan masalahnya, publikasikan uji penerimaan, dan simpan revisi yang diajukan. | Membuka issue, mengirim perubahan ke repositori, atau menggabungkan kode. |
| Komunitas dan AI | Sebelum pekerjaan dimulai, komunitas menetapkan seberapa kuat bukti yang diperlukan, cara mengukur manfaat, dan metode pembagian. AI membantu membandingkan hasil dan mengidentifikasi keberatan dari sudut pandang keenam pohon. | Hasil pemungutan suara, skor AI, persetujuan pemimpin, atau tanda tangan tanpa bukti pendukung. |
| Kontrak inti | Periksa ketentuan yang disepakati, otorisasi, dana yang tersedia, kelayakan penerima, dan bagian yang belum dibayar. Catat perpindahan dana yang benar-benar terjadi. | Janji pendanaan, salinan kedua dari bukti penerimaan yang sama, atau hitung mundur yang mencapai nol. |

Sebuah [kontrak Ethereum](https://ethereum.org/en/developers/docs/smart-contracts/) memerlukan transaksi agar bisa dijalankan. [Data dari luar](https://ethereum.org/en/developers/docs/oracles/) harus dikirimkan ke kontrak. Setiap peninjau mengajukan klaim yang bisa diperiksa kontrak berdasarkan aturannya. Tanda tangan menunjukkan sumber klaim itu. Orang lain tetap harus bisa mengulangi pengujiannya.

**Seratus kali push dengan satu hasil yang berguna dan terverifikasi hanya dicatat sebagai satu hasil.** Beberapa orang bisa berkontribusi pada hasil itu. Besar kecilnya tagihan komputasi tidak menambah atau mengurangi pengakuan atas kontribusi mereka. Percobaan yang gagal hanya bisa mendukung temuan tersendiri jika menjawab pertanyaan lain melalui pengujian tersendiri.

## 🟡 Satu sayembara, dua kemungkinan akhir

Seorang pemohon menyetor 80 token dan seorang pendukung menyetor 20 token dari jenis aset yang sama. Asumsikan tidak ada biaya. Tugasnya adalah mendeteksi pembayaran yang salah sasaran dalam [buku besar uji](bounty.md). **130 adalah angka dalam data uji. Hadiah sayembaranya 100.**

| Langkah | Yang berubah | Jumlah yang masih ditahan |
| --- | --- | ---: |
| Buka `B-01` sesuai ketentuan `v1` | Tetapkan ketentuan dan tenggat. Baru 80 yang diterima. Catat 20 yang dijanjikan secara terpisah. | 80 |
| Tambahkan dana | Setoran 20 sudah masuk. Cocokkan kedua catatan transfer dengan satu setoran itu. | 100 |
| Tinjauan | Tiga issue menjelaskan satu perbaikan yang sama. Uji kasus pembayaran yang benar dan yang salah. Simpan keberatan beserta buktinya. | 100 |
| A · Terima `O-01` | Dalam contoh ini, satu pemecah masalah yang memenuhi syarat berhak atas seluruh hadiah. Catat 100 sebagai jumlah yang harus dibayarkan. | 100 |
| A · Bayar sebagian | Pastikan bahwa 70 sudah diterima. Jika bukti penerimaan yang sama diajukan lagi, jumlahnya tidak berubah. | 30 |
| A · Sanggahan atas hasil | Tahan 30 yang disengketakan meskipun tenggat telah berlalu. Sisa 30 baru boleh dibayarkan setelah sanggahan diselesaikan dan klaim dipastikan tetap sah. | 30 → 0 |
| B · Kemungkinan lain, tidak ada hasil yang memenuhi syarat | Kembali ke baris peninjauan. Tenggat berlalu tanpa ada hasil yang diterima, peninjauan yang tertunda, sanggahan yang belum selesai, ataupun pembayaran yang statusnya belum pasti. Kembalikan setoran kepada pemberi dana semula, masing-masing 80 kepada pemohon dan 20 kepada pendukung. | 100 → 0 |

A dan B merupakan dua kemungkinan yang tidak bisa terjadi bersamaan. Setelah suatu bagian dicadangkan untuk hasil yang diterima, lewatnya tenggat saja tidak bisa menjadi alasan untuk mengembalikan bagian itu kepada pemberi dana. Transfer yang sudah dikonfirmasi tetap tercatat meskipun kemudian muncul bukti baru.

## 🟡 Delapan tugas untuk kotak yang sama

| Tugas | Apa yang perlu diperiksa |
| --- | --- |
| 1 · Kunci | Identifikasi sayembara, ketentuan, aset, jaringan, dan pemberi dana. Hitung setiap setoran yang benar-benar masuk satu kali saja. Untuk setiap kumpulan dana, tetapkan satu pihak yang berwenang melakukan pembayaran. |
| 2 · Periksa kelayakan | Penerima imbalan pribadi harus memiliki kartu identitas yang tidak dapat dipindahtangankan (SBT). Tahan bagian kontributor selama statusnya belum jelas. Jika kontributor dipastikan tidak memiliki kartu, bagiannya masuk ke aset bersama yang dilindungi. Pemimpin proyek tidak boleh menariknya. |
| 3 · Lakukan pembukuan | Pisahkan komitmen, jumlah yang harus dibayarkan, dana yang masih dalam proses transfer, dan dana yang sudah dipastikan diterima. Cocokkan setiap transfer dengan sumber dan tujuannya. |
| 4 · Alokasikan | Terapkan metode yang telah diumumkan pada kontribusi yang diterima. Jumlah seluruh bagian tidak boleh melebihi dana yang terkumpul. Nama atau bukti baru tidak bisa menghasilkan bagian tambahan untuk pekerjaan yang sama. |
| 5 · Bayar | Bayarkan hanya bagian yang sudah diotorisasi, tidak disengketakan, dan masih terutang, ke tujuan yang disepakati. Jika transfer gagal, bagian itu tetap harus dibayar. Jika belum pasti apakah pembayaran diterima, cadangkan jumlahnya dan cocokkan catatan sebelum mencoba lagi. |
| 6 · Cegah klaim berulang | Periksa sisa yang belum dibayar untuk setiap bagian dan otorisasi sekali pakai. Lakukan pembayaran beserta pencatatannya dalam satu operasi. Jumlah total yang benar tetap bisa menyembunyikan pembayaran kepada orang yang salah. |
| 7 · Kembalikan dana | Gunakan catatan setoran awal. Jangan pernah menggunakan unit yang sama untuk pembayaran sekaligus pengembalian dana. Cocokkan setiap pengembalian dengan catatannya secara terpisah. |
| 8 · Keluarkan token dari peredaran jika pemegang memilih untuk menukarnya | Cadangkan token yang dipilih secara terpisah. Bakar token hanya sesuai dengan sumber daya yang sudah dipastikan diterima dari penawaran yang didanai secara terpisah. Pembayaran hadiah sayembara hanya memindahkan token yang sudah ada. |

**Untuk setiap sayembara dan aset**, jumlah dana yang diterima sama dengan jumlah dana yang masih ditahan ditambah pembayaran kepada perorangan yang sudah dikonfirmasi, transfer ke aset bersama, dan pengembalian dana. Sampai dilunasi, kewajiban yang belum dibayar tetap termasuk dalam dana yang ditahan. Periksa jumlah untuk setiap penerima dan jumlah keseluruhan. Jangan tambahkan kewajiban ke saldo kas.

<details>
<summary>Apa yang harus bisa diuji ulang oleh peninjau berikutnya?</summary>

Simpan revisi kode sumber, pengujian, masukan, hasil, contoh penyangkal, dan tautan antara pengajuan yang setara. Kaitkan peninjauan dengan sayembara, versi dan sidik jari digital ketentuan, hasil, bagian tiap kontributor, kewenangan peninjau, dan status sengketa. Periksa apakah semuanya masih berlaku sebelum penyelesaian pembayaran. Keputusan pengganti harus merujuk pada keputusan sebelumnya.

Otorisasi memuat jaringan, kontrak, sayembara, ketentuan, hasil, bagian, penerima, aset, jumlah, waktu kedaluwarsa, dan ID otorisasi yang unik. Bukti penerimaan menunjukkan jaringan, transaksi, dan transfer yang dimaksud. Dua transfer dalam satu transaksi bisa merupakan dua transfer yang berbeda. Dua solusi dengan nama berbeda bisa saja setara. Untuk menentukan kesetaraan itu, diperlukan bukti dan peninjauan di luar kontrak.

Jangan simpan pemetaan identitas pribadi, informasi rahasia, atau bukti penerimaan pribadi di Git maupun blockchain publik. Gunakan pengenal fiktif di sini. Dompet biasa bisa digunakan dalam rancangan mendatang. Kepemilikan dompet saja tidak membuktikan bahwa setiap pemilik adalah orang yang berbeda.

[Lima kemungkinan integrasi](components.md) menjelaskan cara lain untuk menyediakan bukti atau menyelesaikan pembayaran hadiah sayembara. Jika kumpulan dana Allo dipilih untuk melakukan pembayaran, kontrak inti mencatat penyelesaian pembayaran tersebut dan tidak boleh mengirimkan dana yang sama untuk kedua kalinya. Kelima integrasi itu tidak diperlukan untuk simulasi di atas kertas ini.

</details>

## 🟡 Apa yang tetap terpisah?

- Pemimpin proyek bisa menentukan penggunaan dana proyek yang tidak terikat ketentuan khusus. [Buku besar proyek](ledger.md) membedakan pemberian sukarela dari jumlah yang sudah wajib dibayar. Pemimpin tidak boleh mengambil hadiah sayembara yang terkunci ataupun aset bersama.
- Penerbitan token tata kelola atas pekerjaan awal yang sudah diverifikasi memerlukan keputusan tersendiri. Tanpa hasil yang bermanfaat, upaya saja tidak cukup untuk menerbitkan token. Kehadiran sponsor di kemudian hari tidak otomatis memberikan imbalan kedua.
- Setelah menerima 100 token, pemecah masalah dalam [contoh penukaran](bounty.md) terpisah menyimpan 50, menawarkan 30 untuk ditukar dengan 15 U dan 20 untuk ditukar dengan dua jam penggunaan GPU. Di sini U berarti USDT. Jika hanya 15 U yang diterima dan pesanan penggunaan perangkat sudah dipastikan batal, bakar 30 dan simpan 70. Jika status pesanan belum jelas, token terkait tetap dicadangkan. Contoh ini tidak menyiratkan harga tetap, jaminan penukaran, atau penggunaan aset bersama.

## ❓ Sebelum rancangan ini bisa diwujudkan

Siapa yang boleh mengesahkan hasil dan status kartu, menyanggah keputusan, menyelesaikan sengketa, atau menunda pembayaran? Berapa lama dana boleh ditahan? Bagaimana jika dompet hilang atau kesalahan baru ditemukan setelah pembayaran? Blockchain, aset, biaya, aturan pembulatan, batas penerbitan, jaminan pendukung, dan kewenangan untuk memperbarui sistem seperti apa yang bisa diterima komunitas?

[Ajukan contoh penyangkal dalam bahasa Anda](CONTRIBUTING.md)

# Sayembara dan kegunaan token tata kelola

[📚 Panduan membaca](guide.md) · [English](../../governance/bounties/README.md) · [🌐 15](../README.md)

↪ [Anda memesan dua jam. Berapa lama yang bisa Anda gunakan?](compute.md) · [Satu alat. Berapa masalah yang berhasil diselesaikannya?](one.md)

**Draf diskusi 0.1** · [繁體中文](../../社區規則/懸賞機制與治理代幣草案.md) · [Tata kelola enam pohon](matrix.md) · [Imbalan untuk pengembang](work.md) · [Contoh buku besar](ledger.md)

🟡 Usulan AI atau contoh fiktif · ❓ Pertanyaan terbuka. Draf ini tidak menerbitkan token, tidak memasang kontrak di jaringan, dan tidak memberikan izin untuk melakukan pembayaran apa pun.

[Bagaimana Drips Wave, Drips, EAS, Allo, dan UMA bisa bekerja sama](components.md) · Termasuk pemeriksaan tanda tangan dan pembayaran.

[Kontrak inti](contract.md) · Coba skenario pembayaran terakhir dan skenario alternatif berupa pengembalian dana.

> **Saya bisa menawarkan token tata kelola milik saya sebagai imbalan untuk memecahkan masalah yang belum bisa saya atasi. Jika Anda berhasil memecahkannya, Anda bisa menawarkan token itu sebagai imbalan untuk menjawab pertanyaan Anda berikutnya.**

## 🎯 Kapan suatu masalah dianggap terpecahkan?

Komunitas terlebih dahulu membahas secara terbuka kriteria penerimaan, cara mengukur nilai, dan cara membagi imbalan. **Seratus kali push dengan satu hasil yang bisa diverifikasi hanya mendapat satu entri dalam catatan kontribusi.** Aktivitas saja tidak menghasilkan token. Setiap pemecah masalah mengelola biaya komputasinya sendiri. Besar kecilnya biaya itu tidak mengubah pengakuan atas kontribusinya.

🟡 Ambil dua bagian yang sudah disepakati dalam [contoh buku besar](ledger.md). Ubah angka pembayaran pada salinannya untuk menguji apakah suatu alat bisa mendeteksi kesalahan.

| Uji | Penemu masalah berhak atas 30 | Orang yang memperbaiki peta berhak atas 100 | Apa yang seharusnya dilaporkan alat itu? |
| --- | ---: | ---: | --- |
| Pembayaran benar | Menerima 30 | Menerima 100 | Total 130. Keduanya sudah menerima bagian masing-masing. |
| Pembayaran salah sasaran | Menerima 60 | Menerima 70 | Totalnya tetap 130. Satu orang menerima kelebihan 30, sedangkan yang lain masih berhak menerima 30 lagi. |

Jika hanya memeriksa total, kesalahan pada kasus kedua akan luput. Alat itu harus bisa menunjukkan kedua selisih tanpa menandai kasus pertama sebagai kesalahan. Tiga issue yang menjelaskan perbaikan yang sama tetap dihitung sebagai satu hasil. Klaim bahwa alat itu juga bisa mendeteksi pembayaran yang dicatat dua kali perlu diuji tersendiri.

## 🟡 Cara kerja sayembara

| Tahap | Apa yang terjadi pada token dan bukti? |
| --- | --- |
| 📣 Umumkan | Buka issue di GitHub yang memuat masalah, contoh hasil yang bisa diterima, versi aturan, tenggat, dan imbalan. Pemohon mengunci token miliknya sendiri. Orang lain bisa menambah hadiah sayembara. Catat setiap setoran secara terpisah. |
| 🧩 Coba | Siapa pun boleh menerima tantangan ini. Sertakan perbandingan kondisi sebelum dan sesudah perbaikan, bukti yang bisa diuji ulang, serta catatan pekerjaan masing-masing orang. Pemecah masalah tidak perlu ikut mendanai sayembara yang diadakan pemohon. |
| 🔬 Tinjau | Uji ulang sesuai ketentuan yang diumumkan saat pekerjaan dimulai. Periksa hasilnya, cari klaim ganda, identifikasi kontributor, lalu periksa bagian dan kelayakan masing-masing. Siapa pun bisa mengajukan contoh penyangkal. Penggabungan kode saja tidak membuat token dicairkan. |
| ⚖️ Sengketa | Simpan bukti yang saling bertentangan dan tahan jumlah yang disengketakan selama peninjauan. Lewatnya tenggat tidak boleh memicu pengembalian dana selama ada klaim yang belum diputuskan. |
| 🍎 Terima | Bagikan hadiah sayembara yang terkunci sesuai dengan kontribusi masing-masing. Orang-orang yang bersama-sama memecahkan satu masalah berbagi hadiah itu. Untuk setiap orang, catat jumlah yang menjadi haknya, jumlah yang sudah dibayar, dan sisanya yang belum dibayar. Pada pembayaran lanjutan, bayarkan hanya sisa yang masih terutang. |
| 🔓 Kedaluwarsa | Jika tenggat berlalu tanpa ada hasil yang diterima, peninjauan yang masih tertunda, ataupun sengketa yang belum selesai, kembalikan sisa setiap setoran kepada pemberi dana masing-masing. |

**Token yang terkunci** masih ada dan menunggu peninjauan, pencairan, atau pengembalian. **Token yang dibakar** keluar dari peredaran. Pembayaran hadiah sayembara memindahkan token yang sudah ada dari pemberi dana kepada pemecah masalah tanpa mencetak imbalan tambahan untuk pekerjaan yang sama.

Untuk menerima imbalan pribadi, kontributor harus memiliki kartu identitas yang tidak dapat dipindahtangankan (SBT). Jika kontributor dipastikan tidak memiliki kartu, bagiannya masuk ke [aset bersama](shade.md). Bahkan pemimpin proyek pun tidak boleh menarik dana dari aset bersama. 🟡 Jika status kelayakannya belum jelas, tunda keputusan. Catat pembayaran, pengakuan, dan sumber daya yang digunakan bersama secara terpisah.

## 🪙 Apa lagi yang bisa dilakukan token tata kelola?

Gagasan token tata kelola berawal dari aset bersama. Kontributor awal bisa memperoleh token atas hasil terverifikasi sebelum ada sponsor. Setiap orang bebas memutuskan apakah akan menyimpan tokennya. Jika token berpindah tangan, catatan pekerjaan tetap melekat pada kontributor asal. Bisa saja tidak ada yang mau membeli token itu. Pendapatan proyek tidak menjamin pembayaran kepada perorangan.

| 🟡 Kegunaan | Apa yang bisa kita coba? |
| --- | --- |
| Sayembara | Tawarkan token sebagai imbalan untuk memecahkan masalah atau ikut mendanai pertanyaan yang sama bersama orang lain. |
| Tinjauan ilmiah | Tugaskan seseorang untuk mengulangi penelitian, menguji nilai suatu kumpulan data, atau mencari contoh penyangkal. Membuktikan bahwa suatu klaim keliru bisa menjawab pertanyaan. Mengulangi hasil yang sudah terbukti menambah bukti pada catatan yang sama. |
| Tata kelola | Usulkan apa yang perlu didukung komunitas selanjutnya. Saldo token tidak bisa membuktikan kebenaran suatu klaim. Pendatang baru tanpa token pun bisa membantahnya. |
| Tautkan ke kartu identitas yang tidak dapat dipindahtangankan | Kaitkan hasil yang bisa direproduksi, cakupannya, dan dampak setelahnya dengan kontributor yang bersangkutan. Telaah bagaimana informasi ini bisa membantu memilih peninjau. Membeli token tidak membuat keahlian orang lain berpindah kepada pembeli. |
| Tukar dengan U atau daya komputasi | Jika ada pihak yang secara terpisah berkomitmen menyediakan dana atau waktu penggunaan mesin, pemegang token bisa menyimpan tokennya atau menukar sebagian dengan sumber daya yang ditawarkan. |

## 🟡 Coba dengan 100 token

Misalkan seorang pemecah masalah yang memiliki kartu menerima 100 token. Seorang sponsor secara terpisah menyisihkan U (USDT dalam contoh ini). Penyedia layanan menawarkan waktu penggunaan GPU model tertentu. Kedua sumber daya ini berasal dari luar aset bersama. Angka-angka berikut hanya sebagai ilustrasi. Nilai tukar dan ketersediaan sumber daya tidak dijamin.

| Pilihan | Token yang dialokasikan | Yang diterima pemecah masalah |
| --- | ---: | --- |
| Simpan atau buka sayembara lain | 50 | Simpan 50 token |
| Tukar 10 token dengan 5 U | 30 | Terima 15 U |
| Tukar 10 token dengan 1 jam penggunaan GPU | 20 | Gunakan GPU selama 2 jam |

> Dalam contoh ini, token yang belum terpakai baru bisa digunakan kembali setelah pembatalan dikonfirmasi. Jika 15 U sudah diterima dan status pesanan penggunaan perangkat masih belum jelas, 50 token tersedia, 20 dicadangkan, dan 30 dibakar.

**Simpan 50 token dan bakar 50 setelah sumber daya diterima.** Setiap token hanya bisa digunakan sekali. Jika pemecah masalah menerima 15 U tetapi tidak mendapat layanan komputasi, bakar hanya 30 dan simpan 70. Jika keduanya tidak diterima, simpan seluruh 100 token. Catat token, U, spesifikasi perangkat keras, dan pemakaian sebenarnya secara terpisah dalam buku besar.

## ❓ Pertanyaan terbuka

- Bukti seperti apa yang cukup? Bagaimana komunitas sebaiknya mengakui kontribusi dari solusi yang bersaing, penemuan masalah, dan verifikasi independen? Siapa yang bisa menyelesaikan sengketa tanpa meninjau pekerjaannya sendiri?
- Siapa yang boleh menerbitkan token dan berapa jumlahnya? Bagaimana hak tata kelola mulai berlaku, dialihkan, dan berakhir? Setelah pengalihan, sejauh mana kontribusi sebelumnya, kepemilikan token, atau syarat lain seharusnya menentukan imbalan di masa depan?
- Siapa yang akan menyediakan U dan daya komputasi? Bagaimana komunitas sebaiknya menetapkan ketentuan, menangani penyerahan sebagian sumber daya, dan memastikan bahwa sumber daya yang sama tidak dijanjikan dua kali?

[Taman Eden](README.md) · [Cara mengajukan contoh penyangkal](CONTRIBUTING.md)

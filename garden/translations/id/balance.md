# Jika hasil pertama gagal dalam pengujian berikutnya

[📚 Panduan membaca](guide.md) · [English](../../governance/bounties/balance-check.md) · [🌐 15](../README.md)

↪ [Apa yang kita janjikan?](promise.md)

**🟡 Simulasi di atas kertas · 0.2** · [繁體中文](../../社區規則/尾款反例試算.md) · [Draf awal](contract.md) · [Enam pemeriksaan](matrix.md)

[Coba cocokkan bukti penerimaan](receipts.md) · Dari jumlah total di bawah ini saja, kita tidak bisa mengetahui apakah penerima berubah atau bukti penerimaan yang sama digunakan di buku lain.

> **Di dalam kotak tersisa 30. Ada jawaban yang lebih baik. Bisakah kita menjanjikan 100 lagi?** Kita masih kekurangan 70. Menemukan jawaban yang lebih baik tidak mengembalikan uang ke dalam kotak.

Halaman ini menjelaskan batas berlakunya dua pernyataan dalam versi 0.1. Perhitungan saldo sederhana itu mengandaikan bahwa status semua transfer sudah pasti. Contoh pengembalian dana mengandaikan belum ada pembayaran sebelumnya. Kedua contoh itu belum menjawab apa yang harus dilakukan jika sanggahan terbukti benar. Simulasi ini tidak memindahkan dana apa pun.

## 🟡 Telusuri aliran dana

Setiap baris menunjukkan keadaan **100 unit yang sama** pada suatu saat, untuk satu jenis aset dan satu sayembara. Anggap tidak ada biaya dan tidak ada dana yang berhasil ditarik kembali. Mulailah dari baris saat 70 sudah dibayarkan. Coba setiap kemungkinan secara terpisah. Jangan menjumlahkan angka antarbaris.

| Kasus | Ditahan di sini | Status transfer belum pasti | Diterima perorangan | Sudah masuk ke aset bersama | Dikembalikan kepada para pemberi dana |
| --- | ---: | ---: | ---: | ---: | ---: |
| A · Setoran 80 dan 20 masuk | 100 | 0 | 0 | 0 | 0 |
| B · 70 diterima | 30 | 0 | 70 | 0 | 0 |
| C · Sisa 30 sudah dikirim, statusnya belum jelas | 0 | 30 | 70 | 0 | 0 |
| D · Transfer dipastikan gagal, 30 kembali tercatat di sini | 30 | 0 | 70 | 0 | 0 |
| E · Sisa 30 dipastikan sudah diterima | 0 | 0 | 100 | 0 | 0 |
| F · Setelah B, keputusan menerima hasil sebelumnya dibatalkan | 30 | 0 | 70 | 0 | 0 |
| G · Dari A, sayembara ditutup tanpa ada yang memenuhi syarat dan tanpa urusan yang tertunda | 0 | 0 | 0 | 0 | 100 |
| H · Dari A, bagian yang disetujui bagi kontributor yang dipastikan tidak memiliki kartu sudah masuk ke aset bersama | 0 | 0 | 0 | 100 | 0 |

Jumlahkan kelima kolom pada setiap baris. Setiap unit hanya boleh masuk ke satu kolom. Pada C, angka nol berarti tidak ada dana **lain** yang bisa dialokasikan. Angka itu tidak memberi tahu kita saldo yang sedang ditampilkan di layar dompet. Tunggu bukti sebelum mencoba lagi atau mengembalikan dana. Ketiadaan bukti penerimaan saja tidak membuktikan transfer gagal ataupun berhasil. D dan E adalah dua kemungkinan penyelesaian C.

Cocokkan catatan secara terpisah untuk setiap sayembara, jaringan, dan aset. Sekalipun ada 70 untuk sayembara lain di dompet yang sama, dana itu tidak boleh dipakai untuk menutup kekurangan ini. Cocokkan jumlah dan tujuan setiap transfer. Jika kemudian ada dana yang berhasil ditarik kembali, verifikasi dan catat sebagai penerimaan tersendiri yang ditautkan ke pembayaran awal.

## 🟡 Angka yang sama, hak yang berbeda

| Apa yang berubah setelah B? | Apa yang bisa kita simpulkan? | Apa yang belum diputuskan? |
| --- | --- | --- |
| Pemecah masalah masih memenuhi syarat dan hasilnya tetap diakui | Masih ada 30 yang harus dibayar. Sebelum mengizinkan pembayaran, periksa apakah ada transfer yang statusnya belum pasti. | Siapa yang berwenang mencairkan dana itu? |
| Bukti untuk hasil pertama tidak lolos pengujian | Pembayaran 70 sudah diterima. Tautkan koreksi ke temuan awal. Tahan sisa 30 selama peninjauan. | Adakah yang berhak atas sisa 30 itu? Jika ada, siapa? |
| Solusi lain lolos | Untuk memenuhi klaim baru sebesar 100, dana yang tersisa hanya 30 sehingga masih kurang 70. Catat usulan klaim ini secara terpisah dari hadiah yang dananya sudah tersedia. | Masih perlu diputuskan bagaimana menerapkan ketentuan sebelumnya, apakah dana bisa ditarik kembali, siapa yang menanggung kerugian, dan apakah akan ada pendanaan baru. |
| Sebuah dompet hilang | Kehilangan akses saja tidak membuktikan bahwa orang itu tidak memiliki kartu. Tunda pembayaran bagiannya selama statusnya belum jelas. | Tanggal mana yang menjadi acuan untuk menentukan apakah seseorang memenuhi syarat? Bagaimana aksesnya bisa dipulihkan? |

**Bedakan dana yang tersedia, klaim, dan kewenangan.** Pembayaran 70 tetap tercatat sekalipun solusi pertama tidak lagi diakui. Klaim bisa saja sah meski dananya kurang. Simulasi ini tidak membatalkan klaim, mengizinkan pembayaran kedua, mewajibkan pengembalian uang, ataupun membagi sisa 30 di antara para pemberi dana. Aset bersama yang dilindungi tetap tidak disentuh.

## 🟡 Apakah setiap keberatan memengaruhi pembayaran ini?

Bayangkan tugas lain yang juga menyisakan 30 untuk dibayar. Yang diuji adalah janji bahwa air akan sampai paling lambat saat fajar **jika listrik tersedia**. Siapa pun, termasuk pendatang baru tanpa token, boleh mengajukan bukti.

| Bukti | Dampak terhadap pengujian ini | Tambahan dana yang ditahan akibat laporan ini |
| --- | --- | ---: |
| Sepanjang malam air tidak sampai meskipun listrik tersedia dan kondisi sesuai kesepakatan | Tinjau ulang hasil uji penyaluran air. Tahan bagian yang belum dibayar selama peninjauan. | 30 |
| Air tidak sampai saat listrik padam, di luar kondisi yang disepakati | Catat pertanyaan tentang ketahanan sistem saat terjadi gangguan. Kejadian ini tidak membantah janji yang hanya berlaku saat listrik tersedia. | 0 |
| Salinan lain dari laporan yang sudah dijawab, tanpa bukti baru | Tautkan laporan itu ke keputusan sebelumnya. Periksa ulang jika kondisi atau hasil pengamatan berubah. | 0 |

Jika tidak ada tambahan dana yang ditahan, bukan berarti dana boleh dicairkan. Dana yang ditahan sebelumnya tetap ditahan. Jika kaitan laporan dengan pengujian belum jelas, sebutkan klaim yang disengketakan dan minta peninjauan. Catat siapa yang menunggu, sejak kapan, bukti apa yang masih kurang, dan kapan kasus itu akan diperiksa lagi. Berakhirnya masa tunggu saja tidak menentukan apakah bukti sudah memadai.

❓ Siapa yang menentukan apakah suatu laporan relevan? Siapa yang bisa menyanggah keputusan itu, dan kapan tanggapan wajib diberikan? Bagaimana orang yang tidak memiliki sumber daya bisa ikut serta selama menunggu? Risiko mana yang harus ditanggung sponsor, pemecah masalah, atau pihak lain yang bersedia? Semua ini masih terbuka untuk dibahas.

[Periksa angkanya](../../governance/bounties/settlement-examples.csv) · [Sumbangkan kasus lain](CONTRIBUTING.md)

# Bagaimana lima proyek sumber terbuka bisa mendukung satu sayembara?

[📚 Panduan membaca](guide.md) · [English](../../governance/bounties/integrations.md) · [🌐 15](../README.md)

[繁體中文](../../社區規則/懸賞整合討論.md) · [Sayembara dan token tata kelola](bounty.md) · [Tata kelola enam pohon](matrix.md) · [Contoh buku besar](ledger.md)

[Kontrak inti](contract.md) · Hanya satu pihak yang berwenang membayar hadiah untuk setiap sayembara.

**🟡 Usulan integrasi 0.1** · Tautan mengarah ke berkas kode sumber publik yang telah ditinjau. Belum ada layanan yang terhubung, dompet yang diaktifkan, ataupun hadiah sayembara yang dibayarkan.

> Seorang pemohon menyetor 80 token. Seorang pendukung menambahkan 20. Jumlah yang bisa dibagikan paling banyak 100 token, sekalipun setiap sistem mencatat setoran tersebut.

## Beri setiap komponen satu tugas

| Komponen | Apa yang bisa ditawarkannya? | Apa yang masih harus ditangani oleh Taman Eden? |
| --- | --- | --- |
| 🎯 [Drips Wave · Tugas](https://github.com/drips-network/app/blob/db527da06beafca932cae8a245c2c04816332062/src/lib/utils/wave/types/issue.ts#L51-L81) | Repositori, nomor issue, tautan pull request, dan status penyelesaian | Tautkan issue yang saling berkaitan ke hasil yang sama. Menutup issue atau mengumpulkan poin di platform saja tidak cukup untuk memperoleh pengakuan atas kontribusi di Taman Eden. |
| 💧 [Drips · Pendanaan dan pembagian](https://github.com/drips-network/contracts/blob/7406d29d08ff1b0560b8fb019aaa27d4fc4c6d70/src/Drips.sol#L464-L560) | Sumber, aset, jumlah yang diterima, dan bukti penerimaan kontribusi | Telusuri dana yang benar-benar ditransfer ke dalam kumpulan dana sayembara. Catat janji pendanaan dan dana yang masih dalam proses transfer secara terpisah. |
| 📜 [EAS · Atestasi](https://github.com/ethereum-attestation-service/eas-contracts/blob/e6e970286ff18bbdfc5d8eff2742c5ece46040e4/contracts/IEAS.sol#L7-L18) | Pernyataan bertanda tangan tentang versi tertentu, dengan rujukan ke pernyataan sebelumnya | Simpan bukti, kondisi yang berlaku, dan contoh penyangkal. Tanda tangan menunjukkan siapa yang menandatangani pernyataan. Hasilnya tetap harus diverifikasi. |
| ⚖️ [UMA · Sanggahan](https://github.com/UMAprotocol/protocol/blob/7e3bf5f39f09148e99a41280e78a6b14938c1a29/packages/core/contracts/optimistic-oracle-v3/interfaces/OptimisticOracleV3Interface.sol#L41-L128) | Klaim yang dirumuskan secara tepat, masa pengajuan sanggahan, dan putusan | Tentukan klaim mana yang sesuai untuk diputuskan pihak luar. Tidak adanya sanggahan selama masa pengajuan sanggahan tidak membuktikan keabsahan ilmiah. Sediakan saluran bagi komunitas untuk mengajukan bukti yang bertentangan. |
| 🍎 [Allo · Kumpulan dana](https://github.com/allo-protocol/allo-v2/blob/d262e7e16cd73d05c81e5a283e5ebbc4c1ea720b/contracts/core/interfaces/IAllo.sol#L221-L252) | Setoran, pendaftaran penerima, alokasi, dan pembayaran | Gunakan [antarmuka strategi](https://github.com/allo-protocol/allo-v2/blob/d262e7e16cd73d05c81e5a283e5ebbc4c1ea720b/contracts/core/interfaces/IStrategy.sol#L148-L161) sebagai dasar untuk merancang mekanisme penitipan dan pengembalian dana, penangguhan pembayaran, serta pemeriksaan pembayaran ganda. Dalam contoh ini, hanya kumpulan dana ini yang digunakan untuk membayar pemecah masalah. |

[Program resmi Wave](https://docs.drips.network/wave/maintainers/participating-in-a-wave/) mengharuskan pengajuan permohonan untuk repositori publik serta memiliki sistem poin dan imbalan sendiri. [Panduan pengembangan](https://github.com/drips-network/app/blob/db527da06beafca932cae8a245c2c04816332062/docs/WAVE_SERVICE_SETUP.md#L106-L125) juga menjelaskan layanan yang memerlukan izin akses. Mulailah uji coba tertutup dengan issue fiktif. Kelak, pembaca data GitHub yang memiliki izin bisa menyediakan catatan. Untuk menghubungkan komponen, pemetaan data, izin akses, dan cara mencocokkan catatan perlu ditetapkan dengan jelas.

**Periksa asetnya terlebih dahulu.** [Drips tidak menerima token](https://github.com/drips-network/contracts/blob/7406d29d08ff1b0560b8fb019aaa27d4fc4c6d70/src/Drips.sol#L457-L464) yang membatasi kepemilikan atau transfer, mengenakan pajak atas transfer, atau menyesuaikan saldo secara otomatis melalui mekanisme rebase. 🟡 Gunakan kartu identitas yang tidak dapat dipindahtangankan hanya untuk memeriksa kelayakan. Jika token tata kelola juga membatasi transfer, gunakan jalur pendanaan itu hanya dalam simulasi dan jangan libatkan Drips dalam transfer.

## 🟡 Telusuri kasus kekurangan pembayaran

1. **Umumkan.** Sayembara `B-01` menggunakan ketentuan `v1`. Total pembayaran dalam masing-masing kasus uji adalah 130. Alat harus bisa membedakan pembayaran yang benar dari kasus ketika satu orang menerima kelebihan 30 dan orang lain menerima kurang 30 dari haknya. Angka 130 adalah bagian dari data uji. Hadiah sayembara sebesar 100 token.
2. **Danai.** Sebanyak 80 token dari pemohon masuk ke kumpulan dana. Drips melaporkan kontribusi sebesar 20. Tunggu hingga aset yang sama masuk ke kumpulan dana. Tautkan kedua bukti penerimaan dan hitung 20 itu sekali saja. Asumsikan tidak ada biaya.
3. **Ajukan.** Tiga issue merujuk pada perbaikan yang sama. Pengujian yang bisa diulang mendukung satu hasil, yaitu `O-01`. Catat versi pengujian, hasil, dan pihak yang menandatanganinya di EAS. Mengganti judul, berpindah akun, atau menambahkan tanda tangan saja tidak menciptakan hasil tambahan.
4. **Tinjau.** Seorang peninjau melaporkan bahwa alat keliru menandai pembayaran yang benar. Simpan keberatan itu, tahan bagian yang terdampak, dan ulangi pengujian awal. Jika perlu, ajukan ke UMA hanya sengketa yang bisa diputuskan dengan jelas. Biarkan perkara yang belum terselesaikan tetap berstatus tertunda.
5. **Selesaikan pembayaran.** Misalkan hanya ada satu penerima yang disetujui. Ia memiliki kartu identitas yang tidak dapat dipindahtangankan, kartunya memenuhi syarat, dan ia berhak atas 100 token. Jika pembayaran sebesar 70 sudah dikonfirmasi, masih ada 30 yang harus dibayar. Jika bukti pembayaran 70 yang sama diterima lagi, sisanya tetap 30. Jika status pembayaran belum jelas, cocokkan dulu catatannya sebelum memutuskan apakah perlu mencoba lagi.

🟡 Cocokkan issue dan hasil berdasarkan ID sayembara dan versi ketentuan. Kaitkan hak setiap orang dengan hasil dan ID bagiannya. Lampirkan bukti penerimaan terpisah untuk setiap setoran, pembayaran, pengembalian dana, dan penukaran. Jika satu transaksi memuat beberapa transfer, tentukan jaringan dan transfer mana yang dimaksud.

## 🟡 Bagaimana kriptografi bisa membantu

| Tahap | Apa yang bisa keliru? | Pengaman yang diusulkan |
| --- | --- | --- |
| Identitas | Seseorang menyamar sebagai penerima untuk mengeklaim imbalan | Tautkan akun GitHub yang sudah diautentikasi dengan [proses masuk melalui dompet](https://eips.ethereum.org/EIPS/eip-4361). Periksa tantangan sekali pakai, domain, dan masa berlaku. Dukung [ERC-1271](https://eips.ethereum.org/EIPS/eip-1271) untuk dompet pintar. Kendali atas dompet saja tidak membuktikan bahwa setiap orang hanya memiliki satu kartu. |
| Penawaran | Ketentuan berubah setelah pekerjaan dimulai | Tetapkan ID sayembara, pengujian, tenggat, aset, dan jumlah yang dijanjikan. [Bakukan format data](https://www.rfc-editor.org/rfc/rfc8785), hitung sidik jari digitalnya, lalu minta pemberi dana menandatanganinya. Simpan kesepakatan awal saat menerbitkan versi baru. |
| Pengajuan | Pemberitahuan palsu atau data uji yang diganti | Verifikasi [tanda tangan webhook GitHub](https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries) dan proses setiap kiriman hanya sekali. Simpan sidik jari digital revisi, masukan, prosedur pengujian, dan keluaran agar orang lain dapat mengulangi pengujian. |
| Tinjauan dan sengketa | Tinjauan palsu atau contoh penyangkal yang hilang | Minta peninjau menandatangani temuan masing-masing. Tautkan bukti baru, pencabutan, dan contoh penyangkal ke catatan asli. Selain tanda tangan, periksa kewenangan penanda tangan, masa berlaku, dan sengketa yang belum selesai. |
| Klaim | Otorisasi yang dipakai ulang atau penerima pembayaran yang diganti | Gunakan [tanda tangan untuk data bertipe sesuai EIP-712](https://eips.ethereum.org/EIPS/eip-712) untuk menetapkan jaringan, kontrak, sayembara, hasil, ID bagian, penerima, aset, jumlah, dan waktu kedaluwarsa. Periksa secara terpisah ID otorisasi sekali pakai dan jumlah pembayaran kumulatif. Lakukan pembayaran dan catat penggunaan otorisasi dalam satu operasi yang tak terpisahkan. |
| Penukaran | Menukar token yang sama dengan U sekaligus daya komputasi | Kaitkan setiap penukaran dengan catatan pencadangan token, bukti penyerahan, dan catatan pembakaran token. Selesaikan penukaran sekali saja setelah penyerahan diverifikasi. Untuk memastikan layanan komputasi benar-benar diberikan, tetap diperlukan bukti pemakaian yang bisa diperiksa. |

**Dua jenis penghitungan ganda memerlukan pemeriksaan yang berbeda.** Pengenal dan buku besar bisa membantu mendeteksi bukti penerimaan yang sama jika diajukan dua kali. Untuk mengenali solusi yang hanya berganti nama, bandingkan masalah, perbaikan, dan dampaknya. Sidik jari digital yang berbeda tetap bisa merujuk pada kontribusi yang sama.

Jangan simpan informasi pribadi, pemetaan identitas, kunci, atau bukti penerimaan asli di repositori maupun blockchain publik. Pertimbangkan untuk memublikasikan hanya data yang diizinkan untuk dibuka dan tidak mengungkap identitas siapa pun.

## ❓ Sebelum menghubungkan apa pun

- Siapa yang bisa mengenali hasil yang setara dan mengotorisasi pembayaran? Bagaimana kita sebaiknya menangani benturan kepentingan dan dompet yang hilang?
- Sengketa mana yang cocok diajukan ke UMA? Siapa yang menyediakan uang jaminan dan membayar biaya? Bagaimana pendatang baru tanpa token bisa mengajukan contoh penyangkal?
- Jaringan, aset, dan izin apa yang bisa digunakan di seluruh komponen? Bagaimana kita memeriksa versi, biaya, lisensi kode sumber, pengembalian dana, dan kegagalan pada sebagian proses?

## 🟡 Empat kasus fiktif untuk dicoba sebelum menghubungkan layanan

| Kasus | Hasil yang diharapkan |
| --- | --- |
| Seseorang mengubah `v1` menjadi `v2` setelah pekerjaan dimulai | Tanda tangan awal berlaku untuk ketentuan awal. Perubahan tidak bisa diam-diam menggantikan kesepakatan itu. |
| Bukti pembayaran 70 yang sama diterima dua kali | Hitung 70 sekali saja. Sisa yang harus dibayar adalah 30. |
| Contoh penyangkal masih menunggu keputusan saat tenggat berlalu | Tahan jumlah yang disengketakan. Cegah pembayaran dan pengembalian dana secara bersamaan. |
| Dari 100 token, pemecah masalah menukar 30 dengan 15 U, tetapi layanan komputasi yang dipesan dengan 20 token tidak pernah diberikan | Bakar hanya 30 token. Pemecah masalah tetap menyimpan 70. |

# 🌳 Satu kartu per orang, satu stempel waktu per lingkar tumbuh

[🌐 15](README.md#languages) · [English](README.md) · [繁體中文](zh-Hant.md) · [🌱](../../../README.md)

🟡 Draf untuk dibahas. Belum ada kartu yang diterbitkan, catatan di blockchain, atau pembayaran. Seperti membuka buku tahunan, setiap orang bisa menemukan kembali halamannya.

![100 catatan penghargaan, satu buku bertanda tangan, satu stempel waktu](stamp.png)

👣 Pemegang tongkat menentukan siklus. Bukti disimpan di GitHub. Saat siklus ditutup, algoritma membandingkan hasil, para pekebun memeriksa siapa yang terlewat, lalu pemegang tongkat menjelaskan pilihannya dan menandatangani buku.

🕰️ Hanya sidik jari digital buku bertanda tangan yang dikirim. Layanan bersama [OpenTimestamps](https://opentimestamps.org/) saat ini gratis, jadi biaya transaksi yang dibayar kebun adalah 0. Setelah Bitcoin mengonfirmasi, periksa bukti .ots yang lengkap dan simpan cadangannya bersama dokumen asli bertanda tangan.

🌳 Jika dicatat satu per satu, diperlukan 100 transaksi. Jika kelak kontrak pintar perlu memeriksa satu entri, coba dahulu di jaringan uji. Akar pohon [Merkle](https://github.com/ethereum-attestation-service/eas-docs-site/blob/main/docs/developer-tools/verify-timestamp.md) bisa didaftarkan dalam 1 transaksi per lingkar. Setiap orang menyimpan entri dan jalur pembuktiannya. Verifikasi bisa menimbulkan biaya tambahan.

🪪 Kartu yang terikat pada akun (SBT) bisa dipakai untuk menelusuri beberapa lingkar. Larangan pemindahan tidak menjamin satu kartu per orang. Gunakan kode fiktif. Simpan data pribadi dan kunci rahasia di luar Git dan blockchain publik.

🍎 Penghargaan tidak memicu pembayaran. Pembagian dibahas terakhir setelah siklus berakhir, dampak sosial terlihat, produktivitas memadai dan keuntungan nyata terkonfirmasi.

**[A1 · A2 · A3](../contribution-ledger/pr-ledger.md#actions) · A1 menemukan kebocoran, A2 memperbaiki katup, A3 memeriksa hasilnya. Jika A1 terlewat, bisakah stempel waktu tetap sah?**

<details>
<summary>🔍 Lihat jawaban</summary>

Bisa. Stempel membuktikan bahwa versi itu sudah ada saat itu. Kelengkapan dan keadilan perlu diperiksa tersendiri. Jika kelalaian dipastikan, usulnya adalah menambahkan A1 di lingkar berikutnya dengan tautan ke laporan awal dan tetap menyimpan buku lama. Laporan yang sama dikirim 100 kali tetap mewakili satu hasil.

Jika A1 semula tercatat lalu baris itu dihapus setelah buku diberi stempel, berkas yang diubah tidak akan cocok dengan stempel awal.

</details>

[💬 Penghargaan · Satu stempel waktu per lingkar tumbuh](https://github.com/Abyss-Voyager/Garden-of-Eden-World/issues) · [📖 English](README.md#proof) · [📖 繁體中文](zh-Hant.md#proof)

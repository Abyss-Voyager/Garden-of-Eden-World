# Bisakah satu bukti penerimaan melunasi dua janji pembayaran?

[📚 Panduan membaca](guide.md) · [English](../../governance/bounties/receipt-check.md) · [🌐 15](../README.md)

↪ [Dua latihan dengan kertas dan pensil](desk.md)

**🟡 Latihan rekonsiliasi** · [繁體中文](../../社區規則/一張收據兩本帳.md) · [Sayembara](balance.md) · [Buku besar proyek](ledger.md)

> Seorang pembuat peta berhak menerima 30 dari sebuah proyek dan 30 lagi dari sebuah sayembara. Di kedua buku besar ada tanda centang. Pembuat peta itu hanya punya satu bukti penerimaan senilai 30. **Ke mana perginya 30 yang lain?**

Perhatikan tiga tabel kecil berikut. Contoh ini menggunakan satuan fiktif yang baru. Buku besar proyek dan sayembara yang ditautkan di atas merupakan latihan terpisah. Semua pembayaran dan identitas di sini fiktif.

| Lihat di sini | Pertanyaan |
| --- | --- |
| [Janji](../../governance/bounties/examples/obligations.csv) | Di buku mana dan untuk bagian mana pembayaran itu dicatat? Apa sumber dananya, jaringan dan aset apa yang digunakan, siapa penerimanya, dan berapa jumlah yang disepakati? |
| [Transfer](../../governance/bounties/examples/transfers.csv) | Transfer mana yang benar-benar sampai? Dalam contoh ini, setiap transfer dikenali dari jaringan, transaksi, dan urutannya dalam transaksi itu. |
| [Pencocokan yang diusulkan](../../governance/bounties/examples/matches.csv) | Berapa dari setiap transfer yang diperhitungkan dalam masing-masing buku? Periksa bersama semua baris dengan huruf kasus yang sama. |

## 🟡 Mulai dengan B, lalu coba C

| Kasus | Isi kedua catatan | Yang bisa dipastikan dari bukti penerimaan |
| --- | --- | --- |
| A | Proyek dan sayembara masing-masing membayar 30 | Ada dua transfer, masing-masing dari sumber dana yang benar. Totalnya 60. |
| B | Kedua buku mencatat pembayaran 30 yang sama | Keduanya merujuk pada satu pembayaran sebesar 30 dari dana sayembara yang terkunci. Tak satu pun menunjukkan adanya pembayaran dari proyek. |
| C | Dua tugas proyek mendapat alokasi 10 dan 20 dari pembayaran 30 yang sama | Jumlahnya cocok. Kedua bagian itu memiliki sumber dana yang diizinkan dan penerima yang sama. Dalam contoh ini, anggap pembagian tersebut sudah diizinkan. |
| D | Kedua entri menunjukkan 30, tetapi penerimanya tertukar | Jumlah keseluruhan, bahkan jumlah yang diterima setiap orang, tetap cocok. Namun, kedua referensi pembayaran merujuk pada penerima yang salah. |
| Q | Pembayaran 5 yang sama dicatat dua kali untuk bagian senilai 10 | Jumlahnya cocok. Alokasi yang tercatat dua kali itu tetap perlu ditinjau. |

Jika semua buku diperiksa bersama, setiap transfer hanya boleh dihitung satu kali. Bandingkan total alokasi dengan jumlah yang benar-benar diterima, lalu cocokkan alokasi tiap bagian dengan kesepakatannya. Dalam latihan ini, gabungkan catatan untuk setiap pasangan transfer dan bagian menjadi satu entri. Tetap tunjukkan bila pembayaran baru dilakukan sebagian. Bedakan aset, jaringan, sumber dana, penerima yang dituju, dan penerima sebenarnya. Kecocokan jumlah tidak membuktikan bahwa pembayaran sudah disetujui.

<details>
<summary>Coba huruf yang lain</summary>

- E membedakan dua transfer dalam satu transaksi. F membedakan dua jaringan yang menggunakan label transaksi yang sama.
- Status G belum pasti. H menggunakan aset lain. I menggunakan dua bukti penerimaan terpisah untuk satu bagian.
- Pada J, alokasinya melebihi nilai satu bagian. Pada K, alokasinya melebihi jumlah dalam satu bukti penerimaan. Pada L, satu bagian baru dibayar sebagian.
- Pada M, seluruh alokasi dicatat dua kali. N menggunakan jaringan lain. O tidak memiliki bukti penerimaan. P menggunakan sumber dana yang salah.

- Pada R, dana dua sayembara yang menggunakan aset yang sama tertukar. Jumlah pada setiap bukti penerimaan tetap cocok, tetapi sumber dananya salah. S memisahkan dana kedua sayembara itu.
- Pada T, bagian senilai 10 dicocokkan dengan sebagian dari jumlah 30 yang tercantum pada bukti penerimaan. Nilai bagian itu cocok. Setelah dibandingkan dengan daftar bukti penerimaan yang terpisah, terlihat bahwa penggunaan sisa 20 belum bisa dijelaskan.
- Pada U, dana satu sayembara dialokasikan dua kali, sementara bukti penerimaan kedua tidak digunakan. Pada V, kedua laporan tampak benar jika diperiksa sendiri-sendiri. Jika digabungkan, terlihat bahwa pembayaran 30 yang sama diklaim dua kali.

**Periksa dari dua arah.** Mulailah dari janji pembayaran, lalu ulangi pemeriksaan dengan bertolak dari daftar transfer yang diperoleh secara independen untuk lingkup yang sama. Hasilnya bisa berbeda. Jika ada sisa, cari penjelasannya. Adanya sisa tidak memberi wewenang untuk menetapkan hadiah baru.

Sekalipun semuanya cocok, hasilnya hanya berlaku untuk baris yang disertakan. Jika ada buku yang tidak disertakan atau satu transfer dicatat dengan dua pengenal berbeda, bandingkan dulu dengan catatan independen sebelum mengandalkan hasilnya. Jika tidak ada pengenal yang andal, biarkan status pencocokan tetap belum pasti.

</details>

## 🟡 Sekarang tukar nama penerima dalam contoh terdahulu

Biarkan [entri asli](../../governance/developer-rewards/ledger/entries.csv) tetap apa adanya. Bayangkan hanya penerima pada `L11` dan `L12` yang ditukar.

| Penerima | Hak penerima | Pembayaran awal | Setelah ditukar |
| --- | ---: | ---: | --- |
| Penemu masalah | 30 | 30 | Menerima 70, kelebihan 40 |
| Penyempurna peta | 100 | 70 | Menerima 30, kurang 70 |

Selisih bersihnya tetap 30. Kini kekurangannya 70 dan kelebihannya 40. Kelebihan pembayaran kepada satu orang tidak melunasi kekurangan pembayaran kepada orang lain. Kedua entri itu mencatat pembayaran dengan total 100. [Uji alat yang terpisah](bounty.md) membandingkan dua skenario pembayaran yang masing-masing berjumlah 130.

[Pemeriksaan luring](../../research/outcomes/ledger.test.ts) membaca data fiktif dan mencoba menukar penerima di memori komputer. Pemeriksaan ini tidak bisa membuktikan bahwa transfer benar-benar terjadi. Tidak ada dompet, kunci, jaringan, atau layanan pembayaran yang terlibat.

```sh
bun test ./research/outcomes/ledger.test.ts
```

❓ Catatan independen apa yang bisa mengungkap adanya buku yang tidak disertakan tanpa mencantumkan identitas pribadi dalam buku besar bersama?

# Sumber daya

[Taman Eden](README.md) · [Enam pohon](garden.md) · [Buku putih](preface.md) · [Semua bahasa](../README.md)

| Buka | Isinya |
| --- | --- |
| 💧 [**Ganti satu sumber daya**](#swap) | Apa yang bisa dipakai, siapa yang boleh, apa hasilnya |
| 🔭 [**Cari barang publik di luar**](#outside) | Pinjam yang sudah ada, lalu beri balik |
| 🔄 [**Serah terima dan tangga**](#handover) | Siapa yang melanjutkan, bagaimana dibuka bertahap |
| 🗂️ [**Panduan sumber daya blockchain**](#fieldguide) | Lima jenis, lengkap dengan sumbernya |

<sub>Isi kotak adalah kata-kata pemilik taman sendiri, diterjemahkan dari bahasa Mandarin, lengkap dengan waktu Taipei saat diucapkan. Yang dibuang hanya kata pengisi dan pengulangan. Bagian yang dilewati ditandai …. “Belum pasti” artinya belum ada yang memutuskan. AI yang menyusun daun-daun ini, dan pemilik taman boleh memindahkannya.</sub>

---

<a id="swap"></a>

![Sumber daya · Sumber daya blockchain · Apakah sertifikat menjamin pompa bisa menyala? · Contoh · Sumber daya · Sisa waktu pakai 2 jam · Hak akses · Siapa boleh menyalakannya? · Hasil · Berapa kebun yang terairi? · Bukti pemakaian menunjukkan berapa banyak daya komputasi yang dipakai. Apa bukti kontribusinya?](assets/res.png)

---

<a id="outside"></a>

## Daun 2 · Cari barang publik di luar

> Jelajahi barang publik di GitHub, lalu bawa balik sesuatu ke pohon-pohon ini.　<sub>01-01 10:39</sub>

<details>
<summary>🔭 Pinjam dari siapa? Mulai dari mana?</summary>

> Sebenarnya perangkat lunak kita semuanya pinjam dari sumber terbuka.　<sub>01-01 09:05</sub>
>
> Sebenarnya Taman Eden itu tumbuh di atas fondasi inti seluruh GitHub.　<sub>12-31 13:32</sub>
>
> Kita gabungkan proyek-proyek mereka, lalu kita pakai sendiri.　<sub>12-31 16:18</sub>
>
> Kita coba pakai koin uji. Uangnya tidak perlu dimasukkan sama sekali.　<sub>12-31 16:18</sub>
>
> Yang paling dekat dengan kita, itu dulu yang diselesaikan.　<sub>12-31 13:22</sub>

❓ **Belum pasti:** komponen milik siapa yang dipinjam di putaran pertama.

</details>

---

<a id="handover"></a>

## Daun 3 · Serah terima dan tangga

> Gagasan piramida itu bagus, ada undakannya seperti tangga. Tapi kamu tidak boleh membatasi orang mau melakukan apa.　<sub>01-01 09:48</sub>

<details>
<summary>🔄 Dua balok. Apa yang belum pasti?</summary>

- **🔄 Berubah dan serah terima:** Kalau keadaan berubah, ikut berubah. Kalau sudah waktunya mundur, ada yang melanjutkan (01-01 09:32, 09:35).
  <br>❓ Belum pasti: siapa yang melanjutkan, dan bagaimana serah terimanya
- **🪜 Tangga:** Ada undakannya, dan dibuka pelan-pelan. Tapi tak ada yang dibatasi mau melakukan apa, dan tak ada yang dipilih dengan standar masyarakat (01-01 09:45, 09:48, 09:50).
  <br>❓ Belum pasti: apa yang diatur oleh tangga itu

</details>

---

<a id="fieldguide"></a>

## Sumber daya blockchain

Sumber daya bisa berupa kapasitas, data, hak, atau aset. Periksa secara terpisah apa yang tercatat di blockchain, apa yang benar-benar tersedia, dan apa hasilnya. Istilahnya bisa berbeda antarjaringan. Komunitas bisa mulai dari contoh-contoh umum ini.

🟡 Kamu boleh meminjam komputer selama dua jam, tetapi hanya memakainya satu jam. Sebelum mengatakan bahwa alat itu membantu tiga kebun, periksa apa yang sudah dikonfirmasi oleh masing-masing kebun. Catat waktu yang tersedia, waktu yang terpakai, dan hasilnya secara terpisah.

<details>
<summary>Komputasi dan ruang</summary>

- **Daya komputasi**　Prosesor melakukan perhitungan. CPU dan GPU bisa menjalankan tugas di luar blockchain. Jam pemakaian mesin mengukur waktu yang dicurahkan. Dalam waktu yang sama, tiap perangkat bisa menyelesaikan jumlah pekerjaan yang berbeda.
- **Ruang blok**　Kapasitas blok membatasi jumlah transaksi dan data yang bisa dimuat. Pengguna membayar biaya untuk memakai jaringan.
- **Pengukuran**　Ethereum mengukur kerja komputasi dalam satuan gas dan Solana dalam compute unit (CU). TRON memakai Bandwidth untuk mengukur ukuran transaksi dalam byte dan Energy untuk mengukur komputasi kontrak. Bobot suara dicatat secara terpisah.
- **Status dan penyimpanan**　Status blockchain memuat data terkini. Berkas besar bisa disimpan di luar blockchain. Alamat konten IPFS mengidentifikasi data. Agar data tetap tersedia, tetap perlu ada yang menyimpan salinannya.

**Sumber**　[Gas Ethereum](https://ethereum.org/en/developers/docs/gas/) · [Komputasi di luar blockchain](https://docs.iex.ec/protocol/proof-of-contribution) · [Blok](https://ethereum.org/en/developers/docs/blocks/) · [Biaya Solana](https://solana.com/docs/core/fees) · [Sumber daya TRON](https://developers.tron.network/docs/resource-model) · [Penyimpanan berkas jangka panjang](https://docs.ipfs.tech/concepts/persistence/)

</details>

<details>
<summary>Jaringan dan verifikasi</summary>

- **Simpul dan konsensus**　Simpul meneruskan dan memeriksa data. Jaringan memakai mekanisme seperti proof of work atau proof of stake untuk menyepakati satu buku besar bersama.
- **Transaksi dan konfirmasi**　Transaksi meminta perubahan status. Pengiriman, pencantuman dalam blok, dan finalitas adalah tiga tahap terpisah. Transaksi yang sudah masuk blok pun bisa gagal. Periksa hasil eksekusinya.
- **Ketersediaan data**　Bisakah pemeriksa memperoleh data yang diperlukan untuk memeriksa hasilnya? Penyimpanan jangka panjang perlu diatur tersendiri.
- **Penskalaan dan pembuktian**　Jaringan lapis kedua (Layer 2) bisa mengelompokkan transaksi. Hasilnya diperiksa sesuai protokol dengan bukti atau mekanisme penyelesaian sengketa.

**Sumber**　[Simpul](https://ethereum.org/en/developers/docs/nodes-and-clients/) · [Konsensus berbasis staking (Proof of Stake)](https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/) · [Bukti kerja (Proof of Work)](https://ethereum.org/en/developers/docs/consensus-mechanisms/pow/) · [Hasil transaksi](https://solana.com/docs/core/transactions) · [Ketersediaan data](https://ethereum.org/en/developers/docs/data-availability/) · [Penskalaan](https://ethereum.org/en/developers/docs/scaling/)

</details>

<details>
<summary>Data dan koneksi</summary>

- **Kueri dan pengindeksan**　Panggilan prosedur jarak jauh (RPC) memungkinkan aplikasi meminta data dari simpul. Indeks menata data agar lebih mudah dicari.
- **Nama dan alamat**　Sebuah nama yang mudah dibaca bisa menunjuk ke sebuah alamat. Nama saja tidak bisa memastikan identitas seseorang yang sebenarnya.
- **Oracle**　Oracle memasok informasi dari luar, seperti harga atau cuaca, ke program di blockchain. Sumber informasinya bisa keliru.
- **Jembatan dan pesan**　Jembatan membawa data atau representasi aset dari satu jaringan ke jaringan lain. Periksa siapa atau apa yang harus dipercaya agar jembatan itu berfungsi. Hindari menghitung aset asli sekaligus representasinya.

**Sumber**　[Kueri simpul](https://ethereum.org/en/developers/docs/apis/json-rpc/) · [Pengindeksan data](https://thegraph.com/docs/en/subgraphs/developing/creating/subgraph-manifest/) · [Layanan nama](https://docs.ens.domains/learn/what-is-ens/) · [Oracle](https://ethereum.org/en/developers/docs/oracles/) · [Jembatan](https://ethereum.org/en/developers/docs/bridges/)

</details>

<details>
<summary>Identitas dan izin</summary>

- **Akun dan dompet**　Dompet membantu mengelola kewenangan untuk menandatangani transaksi. Blockchain bisa mencatat aset sebagai saldo akun atau keluaran transaksi yang belum dibelanjakan.
- **Kontrak pintar dan izin**　Kontrak menjalankan kode. Peran, batas, dan beberapa tanda tangan bisa menentukan siapa boleh melakukan apa. Periksa siapa yang bisa mengubah izin, mencabut akses, atau memutakhirkan kode.
- **Atestasi dan kartu identitas terikat jiwa**　Tanda tangan membantu memverifikasi asal pernyataan. Isinya tetap perlu diperiksa. Token terikat jiwa (SBT) tidak bisa dipindahtangankan. Namun, kartu itu sendiri tidak membuktikan bahwa setiap orang hanya punya satu kartu.
- **Tata kelola**　Hak untuk mengusulkan, memberi suara, dan melaksanakan keputusan bisa dipegang oleh orang yang berbeda. Periksa secara terpisah apakah keputusan itu sudah dilaksanakan.

**Sumber**　[Transaksi Bitcoin](https://developer.bitcoin.org/devguide/transactions.html) · [Akun](https://ethereum.org/en/developers/docs/accounts/) · [Kontrol akses](https://docs.openzeppelin.com/contracts/5.x/access-control) · [Beberapa tanda tangan](https://docs.safe.global/advanced/smart-account-concepts) · [Rujukan ke atestasi](https://docs.attest.org/docs/tutorials/referenced-attestations) · [Standar token terikat jiwa](https://eips.ethereum.org/EIPS/eip-5484) · [Kredensial yang bisa diverifikasi](https://www.w3.org/TR/vc-data-model-2.0/) · [Organisasi terdesentralisasi](https://ethereum.org/en/dao/)

</details>

<details>
<summary>Aset dan milik bersama</summary>

- **Koin asli dan token**　Koin asli jaringan bisa digunakan untuk membayar biaya jaringan. ERC-20 mencatat unit yang bisa saling dipertukarkan, ERC-721 membedakan setiap objek, dan ERC-1155 mengelola beberapa jenis token.
- **Stablecoin dan likuiditas**　Stablecoin dirancang untuk mengikuti suatu nilai acuan. Likuiditas menunjukkan seberapa mudah transaksi bisa dilakukan pada harga yang dapat diterima.
- **Pinjaman dan bagian kepemilikan**　Pinjaman beragunan mengandung risiko likuidasi dan kerugian. Unit kepemilikan dalam vault mewakili hak atas kumpulan aset. Jangan menjumlahkan nilai unit itu dan nilai aset yang mendasarinya sekaligus.
- **Kas, dukungan sponsor, dan barang publik**　Kas bisa menampung aset. Dana sponsor bisa dikhususkan untuk tujuan tertentu. Di Eden, suatu bagian menjadi milik bersama hanya setelah dipastikan bahwa kontributornya tidak punya kartu. Bahkan raja pun tidak boleh menyentuhnya. Ini prinsip komunitas. Eden belum menjalankan pengelolaan dana di blockchain.

**Sumber**　[Standar token](https://ethereum.org/en/developers/docs/standards/tokens/) · [Stablecoin](https://ethereum.org/en/stablecoins/) · [Keuangan terdesentralisasi](https://ethereum.org/en/defi/) · [Likuidasi](https://aave.com/help/borrowing/liquidations) · [Unit kepemilikan dalam vault](https://eips.ethereum.org/EIPS/eip-4626) · [Pendanaan sumber terbuka](https://www.drips.network/solutions/dependency-funding)

</details>

## Daun berikutnya

❓ Dua proyek berhak memakai komputer yang sama pada waktu yang tumpang tindih. Bagaimana kita menghitung kapasitas yang benar-benar tersedia?

🟡 Pilih satu sumber daya untuk latihan ini. Gunakan hanya informasi publik. Jangan pernah menyertakan data pribadi atau kredensial rahasia.

- Nama, jaringan, dan cara penyediaan ＿＿＿＿
- Jumlah, satuan, dan waktu tersedia ＿＿＿＿
- Siapa yang bisa memakainya? Siapa yang bisa mencabut akses? ＿＿＿＿
- Pemakaian nyata dan buktinya ＿＿＿＿
- Hasil dan cara memverifikasinya ＿＿＿＿
- Mungkinkah catatan lain membuat sumber daya ini terhitung dua kali? ＿＿＿＿

[Filsafat](philosophy.md) · [Matematika](mathematics.md) · [Ekonomi](economy.md) · [Hati nurani](conscience.md) · [Sumber daya](resources.md) · [Karma](karma.md)

[Cara berkontribusi](CONTRIBUTING.md)

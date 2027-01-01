# Bukti kontribusi dan dependensi perangkat lunak

[📚 Panduan membaca](guide.md) · [English](../../integrations/README.md) · [🌐 15](../README.md)

🚆 [Telusuri contoh nyata perbaikan sebuah kata](phrases.md) · [繁體中文](../../integrations/火車和程式.md)

Tabel kontribusi bisa menunjukkan pekerjaan yang luput jika kita hanya menghitung kontribusi kode. Berkas pengunci versi (lockfile) bisa menunjukkan paket yang dibutuhkan proyek. Satu baris bisa mencakup beberapa peran. Hubungan antara dua paket belum memberi tahu kita apa yang terjadi saat perangkat lunak dijalankan.

🟡 [Lima komponen untuk satu sayembara](components.md) · Usulan untuk Drips Wave, Drips, EAS, Allo, dan UMA · [繁中討論稿](../../社區規則/懸賞整合討論.md)

## Satu revisi, dua pengamatan

Contoh pertama membaca tiga berkas dari [All Contributors CLI pada revisi 888f3a1](https://github.com/all-contributors/cli/tree/888f3a1020c8a96256bddd7227b0235d9f7d8349). Berkas manifesnya mencantumkan versi **7.2.2**.

| Bukti | Diamati pada revisi tersebut |
| --- | --- |
| [Tabel pengakuan kontribusi](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/.all-contributorsrc) | 106 baris. 81 mencantumkan `code`. 25 lainnya tidak mencantumkannya. |
| [Dependensi wajib](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/package.json#L58-L65) dan [berkas pengunci versi pnpm](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L177-L204) | Ada 6 rekaman versi dependensi langsung dan 26 rekaman versi dependensi tidak langsung. Jika simpul akar disertakan, grafnya memiliki 33 simpul dan 41 sisi berarah. |

Telusuri [`yargs@18.2.1`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L4140-L4147). Baik [`cliui@9.0.1`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L2920-L2924) maupun [`string-width@8.3.0`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L3963-L3970) mengarah ke `strip-ansi@7.2.0`. Contoh ini memeriksa kedua jalur dan hanya menghitung satu kali rekaman versi yang dirujuk keduanya.

## Jalankan secara lokal

Jalankan dari direktori utama repositori dengan Bun (diuji pada versi 1.3.14). Tidak perlu memasang paket. Pengujian menggunakan data buatan dan berjalan secara luring.

```sh
bun test ./integrations
bun run integrations/cli.ts contributors integrations/examples/contributors.json
bun run integrations/cli.ts pnpm integrations/examples/manifest.json integrations/examples/lock.yaml
bun run integrations/cli.ts cyclonedx integrations/examples/cyclonedx.json
bun run integrations/cli.ts deps-dev - < integrations/examples/deps-dev.json
```

Ganti masukan dengan berkas lokal atau gunakan `-` untuk satu aliran masukan. Setiap perintah menghasilkan satu laporan ringkasan dalam format JSON. Program pembaca lokal tidak menerima URL, tidak menulis berkas, dan tidak pernah menjalankan skrip paket. Simpan masukan pribadi di luar sistem kontrol versi. Dalam konteks tertentu, angka yang kecil pun bisa mengungkap informasi.

- **All Contributors.** Baca `.all-contributorsrc` sebagai JSON. Hitung setiap [kata kunci standar](https://allcontributors.org/en/project/specification/emoji-key/) satu kali per baris. Gabungkan label khusus ke dalam `other` dan hitung satu kali per baris. Satu baris bisa mencantumkan beberapa peran. Jika `code` tidak ada, kita hanya tahu bahwa tabel tidak mencantumkannya. Pembuatan laporan berhenti jika format daftar peran keliru.
- **pnpm.** Baca `package.json` dan [berkas pengunci versi v9](https://pnpm.io/lockfile-format). Lewati [dokumen inisialisasi](https://pnpm.io/lockfile) yang bersifat opsional. Cocokkan nama dan spesifikasi versi dependensi wajib pada satu-satunya pengimpor di tingkat akar. Verifikasi versi yang dipilih dan telusuri hanya `dependencies`. Abaikan cabang pengembangan dan cabang opsional. Program ini mendukung rekaman paket biasa dari registri dengan nomor versi stabil yang terdiri dari tiga bagian. Di tingkat akar, spesifikasi bisa berupa versi persis atau menggunakan tanda caret maupun tilde. Pada jalur wajib, pembuatan laporan berhenti jika target tidak ditemukan, deklarasi saling bertentangan, atau terdapat alias, tautan ruang kerja, dependensi sejawat (peer), maupun paket yang disertakan dalam paket lain. Kecocokan berkas lokal saja tidak membuktikan bahwa asalnya sama.
- **Laporan graf.** Hitung setiap pasangan berarah yang sah satu kali. Pisahkan simpul akar. Dahulukan jalur langsung daripada jalur yang lebih panjang. `roots + direct + indirect + unlinkedOrUnknown = nodes`. Jika `incomplete` bernilai benar, ada kekurangan atau pertentangan dalam data yang diberikan. Angka yang dilaporkan tetap menggambarkan hubungan yang teramati. Program pembaca ini tidak memeriksa keabsahan seluruh skema sumber dan tidak membuktikan bahwa paket sudah dipasang atau digunakan.

## Pemeriksaan opsional dengan sumber publik

Setiap perintah hanya membaca sumber HTTPS yang sudah ditentukan ke dalam memori, tanpa menyertakan kredensial. Perintah itu menolak pengalihan dan memeriksa apakah angkanya sesuai dengan yang diharapkan. Tidak ada masukan lokal yang dikirim. Jika pengambilan data gagal atau hasilnya berubah, perintah berhenti dengan kode status selain nol tanpa beralih ke versi lain.

```sh
bun run integrations/public-examples.ts --fetch cli
bun run integrations/public-examples.ts --fetch cyclonedx
bun run integrations/public-examples.ts --fetch deps-dev
```

**Contoh CycloneDX yang terpisah.** [Demo Laravel PHP](https://github.com/CycloneDX/bom-examples/blob/7d9172d00c88c05a8f1ccb90589d111870fc9d86/SBOM/laravel-7.12.0/bom.1.2.json) memiliki 62 komponen di luar simpul akar, 1 dependensi langsung, 61 dependensi tidak langsung, dan 113 sisi. [Program pembaca JSON 1.2](https://github.com/CycloneDX/specification/blob/master/schema/bom-1.2.schema.json#L832-L855) menggunakan `metadata.component` sebagai akar, nilai `bom-ref` yang unik untuk menghubungkan simpul, dan hanya `dependencies` untuk menentukan sisi. Baris yang hanya berisi referensi menandakan simpul daun. Jika barisnya tidak ada, dependensi yang keluar dari simpul itu belum diketahui. Referensi ganda tetap belum bisa dipastikan.

**Contoh deps.dev versi lama.** [GetDependencies v3](https://docs.deps.dev/api/v3/#getdependencies) mengenali simpul berdasarkan indeks, dimulai dari akar. Sampel **7.2.0** memiliki 34 simpul, 33 kunci system/name/version yang berbeda, 6 dependensi langsung, 27 dependensi tidak langsung, dan 44 sisi. Saat diperiksa, permintaan untuk versi 7.2.1 dan 7.2.2 menghasilkan respons HTTP 404. Google mencantumkan 20 Mei 2027 sebagai tanggal penghentian layanan pada alamat tersebut. Berkas JSON v3 yang tersimpan tetap bisa dibaca secara luring.

# Kuis Seru IPA Kelas VII 🎮

Empat game kuis interaktif bergaya kuis langsung untuk modul IPA Kelas VII Bab 1–4. Guru menayangkan soal di proyektor, lalu siswa bergabung dan menjawab dari HP masing-masing dengan PIN atau QR code.

| Game | Bab | Tema |
|---|---|---|
| 🧪 **Misi Lab Sains** | Bab 1 · Hakikat Ilmu Sains dan Metode Ilmiah | Laboratorium |
| 💧 **Petualangan Partikel** | Bab 2 · Zat dan Perubahannya | Partikel |
| 🌡️ **Arena Api & Es** | Bab 3 · Suhu, Kalor, dan Pemuaian | Api dan es |
| 🚀 **Balap Newton** | Bab 4 · Gerak dan Gaya | Balapan dan antariksa |

Setiap game berisi **20 soal** (± 10 menit): pilihan ganda, benar/salah, dan soal bergambar. Tiga soal terakhir adalah **soal bonus (poin ×2)**. Setelah setiap soal muncul pembahasan singkat dari maskot, kemudian klasemen sementara. Permainan ditutup dengan podium juara dan konfeti.

## Fitur

- **Tanpa server sendiri.** Koneksi guru dan siswa memakai WebRTC (PeerJS), sehingga cukup di-hosting gratis di GitHub Pages.
- **Skor seperti kuis langsung.** Jawaban benar bernilai 500–1.000 poin tergantung kecepatan. Ada bonus beruntun 🔥 (+100 per jawaban benar berturut-turut, maksimal +500), dan soal bonus bernilai ×2.
- **Mode Tim (tanpa HP).** Untuk kelas tanpa HP atau internet, kelas dibagi menjadi 2–6 tim, lalu guru menandai tim yang menjawab benar.
- **Unduh hasil (CSV).** Berisi peringkat, skor, dan benar/salah setiap siswa per soal. Bisa dibuka di Excel.
- **Suara dan musik.** Dibuat langsung oleh browser, tanpa file audio. Tekan **M** untuk mematikannya.
- **Menyambung ulang otomatis.** Jika HP siswa terputus, siswa kembali dengan skor yang sama.
- Pintasan keyboard di layar guru: **Spasi/Enter** = lanjut, **F** = layar penuh, **M** = suara.
- Pilihan **Lanjut otomatis** (aktif secara bawaan) menjaga permainan tetap sekitar 10 menit.

## Cara main

**Guru**
1. Buka situs di laptop yang tersambung ke proyektor, pilih game, lalu klik **Mulai sebagai guru**.
2. Siswa memindai QR code, atau membuka `…/play.html` dan memasukkan PIN 6 angka.
3. Setelah nama siswa muncul, klik **Mulai!** Untuk mengeluarkan nama yang tidak pantas, klik nama tersebut di lobi.
4. Di akhir permainan, klik **Unduh hasil (CSV)**.

**Siswa:** pindai QR, isi nama dan avatar, lalu jawab secepat dan setepat mungkin.

> Laptop guru dan HP siswa sama-sama perlu internet (wifi sekolah atau data seluler). Jika koneksi bermasalah, pakai **Mode Tim**.

---

## 🚀 Cara mengunggah ke GitHub dan menjalankannya online (GitHub Pages)

### Cara A: lewat situs GitHub (tanpa perintah, paling mudah)

1. **Buat akun** di <https://github.com> jika belum punya, lalu masuk (*sign in*).
2. Klik tombol **+** di kanan atas, lalu pilih **New repository**.
3. Isi **Repository name**, misalnya `kuis-ipa7`. Pilih **Public**. Jangan centang pilihan apa pun di bawahnya. Klik **Create repository**.
4. Di halaman repositori yang masih kosong, klik tautan **uploading an existing file**.
5. Buka folder `kuis-ipa7` di komputer. Pilih **semua isi folder** (`index.html`, `host.html`, `play.html`, `README.md`, serta folder `assets` dan `data`), lalu **seret ke halaman GitHub**.
   - Pastikan folder `assets` dan `data` ikut terunggah beserta isinya.
   - Yang diunggah adalah *isi* folder `kuis-ipa7`, bukan folder `kuis-ipa7` itu sendiri.
6. Tunggu sampai semua file selesai terunggah, tulis pesan singkat (misalnya `Upload kuis IPA`), lalu klik **Commit changes**.
7. Buka tab **Settings** di repositori, lalu pilih menu **Pages** di sebelah kiri.
8. Pada bagian **Build and deployment**:
   - **Source:** pilih **Deploy from a branch**.
   - **Branch:** pilih **main**, folder **/ (root)**, lalu klik **Save**.
9. Tunggu 1–3 menit, lalu muat ulang halaman Pages. Alamat situs akan muncul, misalnya:
   `https://NAMA-AKUN-ANDA.github.io/kuis-ipa7/`
10. Buka alamat itu di laptop guru. Siswa bergabung lewat QR code yang tampil di layar, atau lewat `https://NAMA-AKUN-ANDA.github.io/kuis-ipa7/play.html`.

### Cara B: lewat Terminal (Git)

Repositori git lokal sudah disiapkan di folder ini dengan satu commit awal. Setelah membuat repositori kosong `kuis-ipa7` di GitHub (langkah 1–3 di atas), jalankan:

```bash
cd /Users/macb/ai/mentoring/socionest/jhs/kuis-ipa7
git remote add origin https://github.com/NAMA-AKUN-ANDA/kuis-ipa7.git
git push -u origin main
```

Saat diminta kata sandi, GitHub tidak menerima kata sandi akun. Pakai **Personal Access Token** (GitHub → Settings → Developer settings → Personal access tokens), atau masuk dengan `gh auth login` jika GitHub CLI terpasang. Setelah itu aktifkan Pages seperti langkah 7–9 di atas.

### Memperbarui soal

Soal ada di `data/bab1.js` sampai `data/bab4.js`. **Opsi pertama selalu jawaban benar**, karena urutan opsi diacak otomatis saat bermain. Untuk soal benar/salah, tulis `tf: true` dan `a: 0` (Benar) atau `a: 1` (Salah). Setelah file diubah:
- **Cara A:** buka file di GitHub, klik ikon pensil ✏️, sunting, lalu klik **Commit changes**.
- **Cara B:** jalankan `git add . && git commit -m "Perbarui soal" && git push`.

Situs akan diperbarui otomatis dalam 1–2 menit.

### Mencoba di komputer sendiri (opsional)

```bash
cd kuis-ipa7
python3 -m http.server 8000
```

Lalu buka <http://localhost:8000>. Untuk mencoba sebagai siswa, buka `play.html` di tab lain.

## Catatan teknis

- File statis saja (HTML, CSS, JS), tanpa *build*. Pustaka [PeerJS](https://peerjs.com) dan [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) sudah disertakan di `assets/vendor/`.
- Koneksi memakai server sinyal publik PeerJS (`0.peerjs.com`). Data permainan dikirim langsung antara laptop guru dan HP siswa. Tidak ada data siswa yang disimpan di server.
- Semua ilustrasi dan maskot dibuat sendiri dengan SVG. Font memakai Google Fonts (Fredoka dan Nunito).

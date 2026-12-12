# Mighty: catat set gym, tahu beban sesi depan

Aplikasi web PHP untuk tugas mata kuliah IPPL (semester 5).

## Versi per tugas

Satu aplikasi yang dikembangkan bertahap. Kode tiap versi dikunci dengan tag Git, jadi versi lama tetap bisa dibuka.

| Versi | Kode | Aplikasi online | Sesi chat |
|---|---|---|---|
| Tugas: Buat satu fitur utama | [tag `tugas`](https://github.com/imadecash/mighty/tree/tugas) | <https://mighty.infinityfreeapp.com/tugas/> | [sesi-claude-code.md](https://github.com/imadecash/mighty/blob/tugas/chat/sesi-claude-code.md) |
| UTS: Black-Box Testing dengan Analisis Nilai Batas | [tag `uts`](https://github.com/imadecash/mighty/tree/uts) | <https://mighty.infinityfreeapp.com/uts/> | [sesi-uts.md](https://github.com/imadecash/mighty/blob/uts/chat/sesi-uts.md) |
| UAS: White-Box Testing dengan Basis Path Testing | [tag `uas`](https://github.com/imadecash/mighty/tree/uas) | <https://mighty.infinityfreeapp.com> | [sesi-uas.md](https://github.com/imadecash/mighty/blob/uas/chat/sesi-uas.md) |

Perubahan UTS: fitur Riwayat sesi dan Kalkulator piring, uji BVA beban per set (`tests/bva-beban.mjs`,
bukti di [`docs/uts`](docs/uts)), dan perbaikan batas bawah beban 0,5 kg yang ditemukan uji tersebut.

Perubahan UAS: Basis Path Testing fungsi `hitung_sesi_berikutnya()` (`tests/jalur_hitung.php` merekam cabang yang dilewati
dengan phpdbg, `tests/jalur-ui.mjs` menjalankan jalur lewat antarmuka; bukti di [`docs/uas`](docs/uas)), dan perbaikan
saran beban yang sebelumnya bisa melewati batas 500 kg.

## Masalah

Orang yang rutin latihan beban di gym (misalnya mahasiswa atau pekerja yang ngegym 2 sampai 4 kali seminggu) sering
lupa beban dan repetisi sesi sebelumnya, lalu bingung kapan harus menaikkan beban. Akibatnya progres mandek,
atau beban dinaikkan terlalu cepat sampai teknik rusak dan rawan cedera.

**Yang ingin mereka lakukan dengan lebih mudah:** setelah selesai latihan, langsung tahu beban yang tepat untuk
sesi berikutnya, termasuk piring mana yang harus dipasang di barbel.

## Fitur utama

**Hitung beban sesi berikutnya.** Pengguna memilih latihan, mencatat set hari ini (beban × repetisi), lalu menekan
*Hitung beban berikutnya*. Aplikasi memakai aturan *double progression*:

| Kondisi | Hasil |
|---|---|
| Semua set mencapai batas atas rentang repetisi | Beban naik 2,5 kg (tubuh atas) atau 5 kg (tubuh bawah), repetisi kembali ke batas bawah |
| Belum semua set mencapai batas atas | Beban tetap, target tambah satu repetisi |
| Dua sesi berturut-turut ada set di bawah batas bawah | Beban turun sekitar 10% (dibulatkan ke bawah ke kelipatan 2,5 kg) |

Hasil ditampilkan bersama gambar barbel dan susunan piring per sisi (batang 20 kg), alasan, dan grafik riwayat.

- **Tanpa login.** Fitur utama langsung bisa dicoba.
- **Data contoh.** 5 latihan dengan 6 sesi riwayat sudah terisi dan menunjukkan ketiga aturan:
  Bench Press naik, Squat tetap, Deadlift turun.
- Catatan pengguna disimpan di `localStorage` browser masing-masing. Tombol *Atur ulang data contoh* mengembalikan
  data awal.

## Cara menjalankan

Butuh PHP 8.1 atau lebih baru. Tidak perlu database atau Composer.

```bash
php -S 127.0.0.1:8000 -t htdocs
```

Lalu buka <http://127.0.0.1:8000>.

### Tes

```bash
php tests/progresi_test.php      # logika perhitungan dan piring (tanpa browser)
node tests/e2e.mjs               # interaksi di Chrome headless; server di atas harus berjalan (Node 22+, Chrome)
node tests/bva-beban.mjs [url] [folder]   # uji nilai batas beban per set 0,5-500 kg lewat antarmuka, simpan tangkapan layar
phpdbg -qrr tests/jalur_hitung.php     # uji jalur independen hitung_sesi_berikutnya(), tampilkan simpul CFG yang dilewati
node tests/jalur-ui.mjs [url] [folder]    # jalankan jalur yang sama lewat antarmuka, simpan tangkapan layar
```

## Aplikasi online

- Repositori: <https://github.com/imadecash/mighty>
- Tautan aplikasi: <https://mighty.infinityfreeapp.com> (hosting gratis InfinityFree; pemuatan pertama bisa beberapa detik)

### Bukti fitur berjalan

Tangkapan layar dari situs online. Bench Press 60 kg dengan 8, 8, 8 repetisi menghasilkan saran 62,5 kg
beserta susunan piring per sisi. `node tests/e2e.mjs https://mighty.infinityfreeapp.com/` juga lulus terhadap situs online.

| Desktop (1440) | Ponsel (390) |
|---|---|
| <img src="docs/bukti-desktop.jpg" alt="Mighty di desktop: alat hitung dengan hasil 62,5 kg" width="560"> | <img src="docs/bukti-ponsel.jpg" alt="Mighty di ponsel: alat hitung dengan hasil 62,5 kg" width="240"> |

## Struktur

```
htdocs/                 # isi folder ini yang diunggah ke hosting
  index.php             # halaman: hero, alat, cara hitung, penutup
  hitung.php            # endpoint JSON: validasi, hitung, kembalikan HTML alat
  lib/progresi.php      # aturan double progression + susunan piring (logika inti)
  lib/tampilan.php      # render HTML alat (dipakai index.php dan hitung.php)
  data/contoh.php       # data contoh
  assets/               # CSS, JS, efek latar grain-gradient
tests/                  # tes logika (PHP) dan tes interaksi (Node + Chrome)
design/figma/           # sumber desain Figma (dibuat lewat figma-cli)
deploy/upload.sh        # unggah htdocs/ via FTP, kredensial dari .env.ftp (tidak di-commit)
```

Tanpa JavaScript, formulir tetap bekerja: data dikirim ke `index.php` dan dihitung di server memakai data contoh.

## Deploy ke InfinityFree

1. Buat file `.env.ftp` di folder proyek (sudah masuk `.gitignore`), isi `FTP_HOST`, `FTP_USER`, `FTP_PASS`
   dari panel InfinityFree.
2. Jalankan `bash deploy/upload.sh`.

## Penggunaan LLM

Proyek ini dikerjakan bersama Claude Code (Anthropic): desain UI di Figma, kode, dan tes.
Salinan sesi chat: [chat/sesi-claude-code.md](https://github.com/imadecash/mighty/blob/main/chat/sesi-claude-code.md). Kata sandi dan token disamarkan dengan `[disembunyikan]`.

<?php
declare(strict_types=1);
require __DIR__ . '/lib/tampilan.php';

// ponytail: tautan proyek diisi setelah repo GitHub dibuat; kosong = tautan disembunyikan.
const REPO_URL = 'https://github.com/imadecash/mighty';
const CHAT_URL = '';

$contoh = require __DIR__ . '/data/contoh.php';
$hariIni = date('Y-m-d');
$aktif = (string) ($_POST['latihan'] ?? $_GET['latihan'] ?? 'bench');
$setKiriman = null;
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST' && is_array($_POST['set'] ?? null)) {
    $setKiriman = array_values(array_filter(array_slice($_POST['set'], 0, 21), 'is_array')); // jalur tanpa JavaScript
}
$alat = render_alat($contoh, $aktif, $setKiriman, $hariIni);
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: strict-origin-when-cross-origin');
?>
<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mighty, hitung beban gym sesi berikutnya</title>
  <meta name="description" content="Catat beban dan repetisi hari ini, lalu lihat beban sesi gym berikutnya beserta piring yang perlu dipasang. Tanpa daftar akun.">
  <meta name="theme-color" content="#141517">
  <meta name="color-scheme" content="dark">
  <meta property="og:title" content="Mighty, hitung beban gym sesi berikutnya">
  <meta property="og:description" content="Catat set gym, tahu beban sesi depan. Tanpa daftar akun, data contoh sudah terisi.">
  <meta property="og:type" content="website">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%230A7F57'/%3E%3Cpath d='M8 23V9l8 9 8-9v14' fill='none' stroke='%23fff' stroke-width='3' stroke-linejoin='round'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@500;600&family=Red+Hat+Text:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/style.css?v=4">
  <script src="assets/js/app.js?v=1" defer></script>
  <script type="module">import fx from './assets/effects/fx.js'; fx.mountAll(document);</script>
</head>
<body>
<a class="lewati" href="#coba">Langsung ke aplikasi</a>
<p class="sr" aria-live="polite" id="pengumuman"></p>

<header class="nav wrap">
  <a class="logo" href="#atas" translate="no">Mighty</a>
  <nav aria-label="Utama" class="tautan-nav" id="menu">
    <a href="#coba">Coba aplikasi</a>
    <a href="#cara">Cara hitung</a>
    <a href="#tentang">Tentang tugas</a>
  </nav>
  <a class="tombol utama kecil nav-cta" href="#coba">Hitung beban saya</a>
  <button class="tombol-menu" type="button" aria-expanded="false" aria-controls="menu" aria-label="Buka menu"><?= ikon('menu') ?></button>
</header>

<main id="atas">
  <section class="hero" aria-labelledby="judul-hero">
    <div class="wrap teks-hero" data-masuk>
      <p class="pil"><i aria-hidden="true"></i>Tanpa daftar akun, data contoh sudah terisi</p>
      <h1 id="judul-hero">Catat set gym, tahu beban sesi depan</h1>
      <p class="lead">Isi beban dan repetisi hari ini, lalu lihat beban sesi depan beserta piring yang perlu dipasang di barbel.</p>
      <div class="aksi-hero">
        <a class="tombol utama" href="#coba">Hitung beban saya</a>
        <a class="tombol garis" href="#cara">Lihat cara hitung</a>
      </div>
    </div>
    <div class="wrap">
      <div class="bingkai" data-fx="grain-gradient" data-fx-seed="11" data-fx-params='{"speed":0.35,"tint":1,"contrast":0.95,"softness":0.6,"calm":0.2,"calmX":0.5,"calmY":0.3}' data-masuk>
        <div class="jendela pratinjau" aria-hidden="true">
          <div class="bilah"><strong>Bench Press</strong><span>Target 3 set, 6 sampai 8 repetisi</span><em>Data contoh</em></div>
          <div class="isi-pratinjau">
            <div class="set-pratinjau">
              <p class="label">Set hari ini</p>
              <?php for ($i = 1; $i <= 3; $i++): ?>
                <div><b><?= $i ?></b><span>60<small>kg</small></span><span>8<small>rep</small></span><i class="cek"></i></div>
              <?php endfor; ?>
            </div>
            <div class="hasil-pratinjau">
              <p class="label">Sesi berikutnya</p>
              <p class="angka"><span class="nilai">62,5</span> <span class="unit">kg</span></p>
              <p class="tren tren-naik"><?= ikon('up') ?>Naik 2,5 kg dari sesi lalu</p>
              <?= render_barbel(susunan_piring(62.5)) ?>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="seksi coba" id="coba" aria-labelledby="judul-coba">
    <div class="wrap">
      <div class="kepala-seksi kepala-baris">
        <div>
          <h2 id="judul-coba">Coba dengan data contoh</h2>
          <p>Lima latihan dan enam sesi riwayat sudah terisi. Ubah angkanya, lalu tekan Hitung.</p>
        </div>
        <button type="button" class="tombol garis" data-aksi="atur-ulang"><?= ikon('reset') ?>Atur ulang data contoh</button>
      </div>
      <div class="jendela alat" id="alat"><?= $alat ?></div>
    </div>
  </section>

  <section class="seksi cara" id="cara" aria-labelledby="judul-cara">
    <div class="wrap">
      <div class="kepala-seksi">
        <h2 id="judul-cara">Satu aturan double progression, tiga kemungkinan hasil</h2>
        <p>Mighty membandingkan repetisi hari ini dengan rentang target latihanmu, lalu memilih satu dari tiga jalur.</p>
      </div>
      <div class="diagram" data-aksi-aktif="naik">
        <div class="simpul">
          <span class="ikon-kotak"><?= ikon('note') ?></span>
          <h3>Set hari ini</h3>
          <p>Bench Press 60 kg dengan 8, 8, 8 repetisi</p>
        </div>
        <div class="garis-alir" aria-hidden="true"><i></i></div>
        <div class="simpul aturan">
          <span class="ikon-kotak"><?= ikon('scale') ?></span>
          <h3>Cek rentang 6 sampai 8</h3>
          <p>Semua set di batas atas? Ada yang di bawah batas bawah dua sesi berturut-turut?</p>
        </div>
        <div class="cabang" aria-hidden="true"><i></i></div>
        <ul class="jalur">
          <li data-jalur="naik"><h3>Naik <span class="lencana">Hasil terakhir</span></h3>
            <p>Semua set mencapai batas atas: tambah 2,5 kg untuk tubuh atas, 5 kg untuk tubuh bawah.</p>
            <p class="contoh">60 kg dengan 8, 8, 8 jadi 62,5 kg</p></li>
          <li data-jalur="tetap"><h3>Tetap <span class="lencana">Hasil terakhir</span></h3>
            <p>Belum semua set mencapai batas atas: beban sama, kejar satu repetisi lagi.</p>
            <p class="contoh">60 kg dengan 8, 8, 7 tetap 60 kg</p></li>
          <li data-jalur="turun"><h3>Turun <span class="lencana">Hasil terakhir</span></h3>
            <p>Dua sesi berturut-turut ada set di bawah batas bawah: kurangi sekitar 10% supaya pulih.</p>
            <p class="contoh">60 kg dengan 5, 5, 4 dua kali jadi 52,5 kg</p></li>
        </ul>
      </div>
    </div>
  </section>

  <section class="seksi penutup" id="tentang" aria-labelledby="judul-penutup">
    <div class="wrap ajakan">
      <h2 id="judul-penutup">Sesi berikutnya dimulai dari catatan hari ini</h2>
      <p>Tanpa akun dan tanpa unduhan. Data tersimpan di browser yang kamu pakai.</p>
      <a class="tombol utama" href="#coba">Hitung beban saya</a>
    </div>
    <div class="footer wrap" role="contentinfo">
      <div class="footer-atas">
        <div>
          <p class="logo" translate="no">Mighty</p>
          <p>Aplikasi web PHP untuk tugas mata kuliah IPPL, semester 5.</p>
        </div>
        <nav aria-label="Footer" class="footer-kolom">
          <div><p class="label">Aplikasi</p><a href="#coba">Coba aplikasi</a><a href="#cara">Cara hitung</a></div>
          <?php if (REPO_URL || CHAT_URL): ?>
            <div><p class="label">Proyek</p>
              <?php if (REPO_URL): ?><a href="<?= e(REPO_URL) ?>"><?= ikon('github') ?>Kode di GitHub</a><?php endif; ?>
              <?php if (CHAT_URL): ?><a href="<?= e(CHAT_URL) ?>">Riwayat sesi chat</a><?php endif; ?>
            </div>
          <?php endif; ?>
        </nav>
      </div>
      <p class="kredit">Font Red Hat oleh Red Hat, lisensi SIL Open Font License. Ikon Lucide, lisensi ISC.</p>
    </div>
  </section>
</main>



<dialog id="dialog-latihan" aria-labelledby="judul-dialog">
  <form method="dialog" id="form-latihan">
    <h2 id="judul-dialog">Tambah latihan</h2>
    <label>Nama latihan<input name="nama" required maxlength="40" autocomplete="off" placeholder="Contoh: Front Squat…"></label>
    <label>Bagian tubuh
      <select name="kelompok"><option value="atas">Tubuh atas (naik 2,5 kg)</option><option value="bawah">Tubuh bawah (naik 5 kg)</option></select>
    </label>
    <div class="dua-kolom">
      <label>Repetisi minimal<input name="rep_min" type="number" inputmode="numeric" min="1" max="50" value="6" required></label>
      <label>Repetisi maksimal<input name="rep_maks" type="number" inputmode="numeric" min="1" max="50" value="8" required></label>
    </div>
    <p class="galat" id="galat-dialog" hidden></p>
    <div class="aksi-dialog">
      <button class="tombol garis" value="batal" formnovalidate>Batal</button>
      <button class="tombol utama" value="simpan">Simpan latihan</button>
    </div>
  </form>
</dialog>

<script type="application/json" id="data-contoh"><?= json_encode($contoh, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) ?></script>
</body>
</html>

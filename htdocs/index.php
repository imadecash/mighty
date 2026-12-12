<?php
declare(strict_types=1);
require __DIR__ . '/lib/tampilan.php';

// ponytail: tautan proyek diisi setelah repo GitHub dibuat; kosong = tautan disembunyikan.
const REPO_URL = 'https://github.com/imadecash/mighty';
const CHAT_URL = 'https://github.com/imadecash/mighty/blob/main/chat/sesi-claude-code.md';

$contoh = require __DIR__ . '/data/contoh.php';
$hariIni = date('Y-m-d');
$aktif = (string) ($_POST['latihan'] ?? $_GET['latihan'] ?? 'bench');
$setKiriman = null;
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST' && is_array($_POST['set'] ?? null)) {
    $setKiriman = array_values(array_filter(array_slice($_POST['set'], 0, 21), 'is_array')); // jalur tanpa JavaScript
}
$alat = render_alat($contoh, $aktif, $setKiriman, $hariIni);
$riwayat = render_riwayat($contoh, $aktif);
$kalkulator = render_kalkulator(isset($_GET['total']) && is_string($_GET['total']) ? $_GET['total'] : '62.5');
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
  <meta property="og:url" content="https://mighty.infinityfreeapp.com/">
  <meta property="og:image" content="https://mighty.infinityfreeapp.com/assets/og.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Mighty: catat set gym, tahu beban sesi depan">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%230A7F57'/%3E%3Cpath d='M8 23V9l8 9 8-9v14' fill='none' stroke='%23fff' stroke-width='3' stroke-linejoin='round'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@500;600&family=Red+Hat+Text:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/style.css?v=12">
  <script src="assets/js/app.js?v=4" defer></script>
  <script type="module">import fx from './assets/effects/fx.js'; fx.mountAll(document);</script>
</head>
<body>
<a class="lewati" href="#coba">Langsung ke aplikasi</a>
<p class="sr" aria-live="polite" id="pengumuman"></p>

<header class="nav wrap">
  <a class="logo" href="#atas" translate="no">Mighty</a>
  <nav aria-label="Utama" class="tautan-nav" id="menu">
    <a href="#masalah">Masalahnya</a>
    <a href="#coba">Coba aplikasi</a>
    <a href="#riwayat">Riwayat</a>
    <a href="#piring">Kalkulator piring</a>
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
              <p class="angka"><span class="nilai"><span class="lama">60</span><span class="baru">62,5</span></span> <span class="unit">kg</span></p>
              <p class="tren tren-naik"><?= ikon('up') ?>Naik 2,5 kg dari sesi lalu</p>
              <?= render_barbel(susunan_piring(62.5)) ?>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="seksi masalah" id="masalah" aria-labelledby="judul-masalah">
    <div class="wrap">
      <div class="kepala-seksi">
        <h2 id="judul-masalah">Latihan rutin, tapi beban sesi depan masih ditebak</h2>
        <p>Untuk kamu yang latihan beban dua sampai empat kali seminggu tanpa pelatih pribadi. Yang dibutuhkan cuma satu: tahu beban sesi berikutnya tanpa menghitung sendiri di sela istirahat.</p>
      </div>
      <ul class="kartu-masalah">
        <li>
          <div class="cuplikan cuplikan-catatan" aria-hidden="true" data-loop>
            <p class="label">Catatan, Selasa</p>
            <p>Bench <s>57,5</s> <span class="koreksi">60 kg?</span></p>
            <p>8, 8, 7… atau 8, 7, 7?</p>
            <p class="redup">Squat: lupa dicatat</p>
          </div>
          <h3>Beban minggu lalu terlupa</h3>
          <p>Catatan tercecer di aplikasi notes, jadi beban hari ini ditebak dari ingatan.</p>
        </li>
        <li>
          <div class="cuplikan cuplikan-ragu" aria-hidden="true" data-loop>
            <p class="label">Bench Press, 60 kg</p>
            <div class="rep-batang">
              <span class="pita-target">Target 6 sampai 8</span>
              <span style="--r:8"><b>8</b></span><span style="--r:8"><b>8</b></span><span style="--r:7"><b>7</b></span>
            </div>
            <p class="tanya">Naik sekarang, atau tunggu sesi depan?</p>
          </div>
          <h3>Tidak yakin kapan harus naik</h3>
          <p>Naik terlalu cepat merusak teknik. Terlalu lama, progres mandek berminggu-minggu.</p>
        </li>
        <li>
          <div class="cuplikan cuplikan-piring" aria-hidden="true" data-loop>
            <p class="label">Target 62,5 kg</p>
            <p class="rumus">62,5 − 20 = 42,5</p>
            <p class="rumus">42,5 ÷ 2 = <b>21,25</b> per sisi</p>
            <p class="tanya">20 + 1,25? Atau 15 + 5 + 1,25?</p>
          </div>
          <h3>Hitung piring di depan rak</h3>
          <p>Total beban harus dipecah per sisi barbel, padahal jeda istirahat cuma dua menit.</p>
        </li>
      </ul>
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

  <section class="seksi riwayat" id="riwayat" aria-labelledby="judul-riwayat">
    <div class="wrap">
      <div class="kepala-seksi kepala-baris">
        <div><h2 id="judul-riwayat">Riwayat sesi, lengkap dengan beban dan volume</h2>
        <p>Setiap hitungan tersimpan sebagai satu sesi. Lihat perkembangan tiap latihan, atau hapus sesi yang salah catat.</p></div>
      </div>
      <div class="jendela alat-riwayat" id="riwayat-isi"><?= $riwayat ?></div>
    </div>
  </section>

  <section class="seksi piring-seksi" id="piring" aria-labelledby="judul-piring">
    <div class="wrap">
      <div class="kepala-seksi kepala-baris">
        <div><h2 id="judul-piring">Kalkulator piring untuk beban berapa pun</h2>
        <p>Mau pemanasan di 47,5 kg atau mencoba beban baru? Isi total beban, langsung terlihat piring yang dipasang di tiap sisi.</p></div>
      </div>
      <div class="jendela alat-piring" id="kalkulator"><?= $kalkulator ?></div>
    </div>
  </section>

  <section class="seksi cara" id="cara" aria-labelledby="judul-cara">
    <div class="wrap">
      <div class="kepala-seksi">
        <h2 id="judul-cara">Satu aturan double progression, tiga kemungkinan hasil</h2>
        <p>Mighty membandingkan repetisi hari ini dengan rentang target latihanmu, lalu memilih satu dari tiga jalur.</p>
      </div>
      <div class="diagram bento" data-aksi-aktif="naik">
        <div class="kartu-aturan">
          <span class="ikon-kotak"><?= ikon('scale') ?></span>
          <h3>Cek rentang 6 sampai 8</h3>
          <p>Mighty membaca repetisi tiap set hari ini, lalu memilih satu dari tiga jalur.</p>
          <div class="skala" aria-hidden="true">
            <span class="skala-pita"></span>
            <span class="skala-set"><i></i><i></i><i></i></span>
            <?php for ($r = 4; $r <= 10; $r++): ?><span class="skala-angka" style="--r:<?= $r ?>"><?= $r ?></span><?php endfor; ?>
          </div>
          <p class="contoh">Bench Press hari ini: 60 kg dengan 8, 8, 8 repetisi</p>
        </div>
        <?php
        $jalur = [
            'naik' => ['Naik', 'Semua set mencapai batas atas: tambah 2,5 kg untuk tubuh atas, 5 kg untuk tubuh bawah.', '60 kg dengan 8, 8, 8 jadi 62,5 kg', [60, 60, 60, 62.5]],
            'tetap' => ['Tetap', 'Belum semua set mencapai batas atas: beban sama, kejar satu repetisi lagi.', '60 kg dengan 8, 8, 7 tetap 60 kg', [57.5, 60, 60, 60]],
            'turun' => ['Turun', 'Dua sesi berturut-turut ada set di bawah batas bawah: kurangi sekitar 10% supaya pulih.', '60 kg dengan 5, 5, 4 dua kali jadi 52,5 kg', [60, 60, 60, 52.5]],
        ];
        foreach ($jalur as $k => [$judul, $aturan, $contohJalur, $beban]): ?>
          <div class="kartu-jalur" data-jalur="<?= $k ?>">
            <h3><?= $judul ?> <span class="lencana">Hasil terakhir</span></h3>
            <p><?= $aturan ?></p>
            <div class="mini" aria-hidden="true" data-loop>
              <?php foreach ($beban as $i => $kg): ?>
                <span<?= $i === 3 ? ' class="depan"' : '' ?> style="--t:<?= ($kg - 50) / 15 ?>;--t0:<?= ($beban[2] - 50) / 15 ?>"><b><?= e(format_kg($kg)) ?></b><i></i><small><?= $i === 3 ? 'Depan' : 'Sesi ' . ($i + 1) ?></small></span>
              <?php endforeach; ?>
            </div>
            <p class="contoh"><?= $contohJalur ?></p>
          </div>
        <?php endforeach; ?>
      </div>
    </div>
  </section>

  <section class="seksi penutup" id="tentang" aria-labelledby="judul-penutup">
    <div class="wrap">
      <p class="pengantar">Tanpa akun dan tanpa unduhan. Data tersimpan di browser yang kamu pakai.</p>
      <div class="baris-ajakan">
        <h2 id="judul-penutup">Sesi berikutnya dimulai dari catatan hari ini</h2>
        <a class="ajakan-besar" href="#coba">Hitung beban saya</a>
      </div>
    </div>
    <div class="footer wrap" role="contentinfo">
      <div class="footer-grid">
        <div class="footer-merek">
          <p>© 2026 <span translate="no">Mighty</span></p>
          <p>Aplikasi web PHP untuk tugas mata kuliah IPPL, semester 5.</p>
          <?php if (REPO_URL): ?><a class="tombol-kotak" href="<?= e(REPO_URL) ?>">Kode di GitHub <?= ikon('github') ?></a><?php endif; ?>
        </div>
        <nav aria-label="Footer" class="footer-kolom">
          <p class="label">Aplikasi</p>
          <a href="#coba">Coba aplikasi</a><a href="#riwayat">Riwayat sesi</a><a href="#piring">Kalkulator piring</a><a href="#cara">Cara hitung</a>
        </nav>
        <div class="footer-kolom">
          <p class="label">Proyek</p>
          <?php if (REPO_URL): ?><a href="<?= e(REPO_URL) ?>#cara-menjalankan">Cara menjalankan</a>
            <a href="<?= e(REPO_URL) ?>/blob/main/tests/progresi_test.php">Tes aturan hitung</a><?php endif; ?>
          <?php if (CHAT_URL): ?><a href="<?= e(CHAT_URL) ?>">Riwayat sesi chat</a><?php endif; ?>
        </div>
        <div class="footer-kolom">
          <p class="label">Aturan bawaan</p>
          <p>Naik 2,5 kg tubuh atas, 5 kg tubuh bawah</p>
          <p>Turun sekitar 10% setelah dua sesi di bawah target</p>
          <p>Batang 20 kg, piring standar 25 sampai 1,25 kg</p>
        </div>
      </div>
      <p class="kredit">Font Red Hat oleh Red Hat, lisensi SIL Open Font License. Ikon Lucide, lisensi ISC.</p>
      <p class="wordmark" aria-hidden="true" translate="no"><?php foreach (str_split('MIGHTY') as $i => $h): ?><span style="--i:<?= $i ?>"><?= $h ?></span><?php endforeach; ?></p>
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

<?php
// Render alat "Coba aplikasi". Dipakai index.php (render awal / tanpa JS) dan hitung.php (setelah aksi).
declare(strict_types=1);
require_once __DIR__ . '/progresi.php';

function e(mixed $s): string
{
    return htmlspecialchars((string) $s, ENT_QUOTES, 'UTF-8');
}

function tanggal_panjang(string $iso): string
{
    static $hari = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    static $bulan = [1 => 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    $t = strtotime($iso);
    return $t ? $hari[(int) date('w', $t)] . ', ' . date('j', $t) . ' ' . $bulan[(int) date('n', $t)] : '';
}

/** Buang data latihan yang rusak dari browser (batas kepercayaan). */
function bersihkan_latihan(mixed $daftar): array
{
    $hasil = [];
    foreach (is_array($daftar) ? array_slice($daftar, 0, 30) : [] as $l) {
        if (!is_array($l) || !preg_match('/^[a-z0-9-]{1,40}$/', (string) ($l['id'] ?? ''))) {
            continue;
        }
        $nama = trim((string) ($l['nama'] ?? ''));
        $min = filter_var($l['rep_min'] ?? null, FILTER_VALIDATE_INT);
        $maks = filter_var($l['rep_maks'] ?? null, FILTER_VALIDATE_INT);
        $kel = $l['kelompok'] ?? '';
        if ($nama === '' || mb_strlen($nama) > 40 || !in_array($kel, ['atas', 'bawah'], true) || !$min || !$maks || $min > $maks || $maks > 50) {
            continue;
        }
        $bersih = ['id' => $l['id'], 'nama' => $nama, 'kelompok' => $kel, 'rep_min' => $min, 'rep_maks' => $maks, 'riwayat' => []];
        foreach (array_slice(is_array($l['riwayat'] ?? null) ? $l['riwayat'] : [], -60) as $s) {
            $set = is_array($s['set'] ?? null) ? array_values($s['set']) : [];
            if (preg_match('/^\d{4}-\d{2}-\d{2}$/', (string) ($s['tanggal'] ?? '')) && $set && !validasi_masukan($bersih, $set)) {
                $bersih['riwayat'][] = ['tanggal' => $s['tanggal'], 'set' => $set];
            }
        }
        $hi = $l['hari_ini'] ?? null;
        if (is_array($hi) && $hi) {
            $bersih['hari_ini'] = array_map(fn($p) => is_array($p) ? [(float) ($p[0] ?? 0), (int) ($p[1] ?? 0)] : [0, 0], array_slice($hi, 0, 20));
        }
        $sr = $l['saran_terakhir'] ?? null;
        if (is_array($sr) && is_numeric($sr['beban'] ?? null) && is_numeric($sr['rep_target'] ?? null)) {
            $bersih['saran_terakhir'] = ['beban' => (float) $sr['beban'], 'rep_target' => (int) $sr['rep_target'], 'tanggal' => (string) ($sr['tanggal'] ?? '')];
        }
        $hasil[] = $bersih;
    }
    return $hasil;
}

/**
 * Tentukan isian & hasil untuk latihan aktif.
 * $setKiriman: set dari pengguna (aksi hitung) atau null (aksi tampil).
 */
function siapkan_alat(array $latihan, ?array $setKiriman, string $hariIni): array
{
    $riwayat = $latihan['riwayat'];
    $akhir = end($riwayat) ?: null;
    $adaHariIni = $akhir && $akhir['tanggal'] === $hariIni;
    $sebelum = $adaHariIni ? array_slice($riwayat, 0, -1) : $riwayat;
    $sesiLalu = end($sebelum) ?: null;
    $galat = [];
    $hasil = null;

    if ($setKiriman !== null) {
        $set = $setKiriman;
        $galat = validasi_masukan($latihan, $set);
    } elseif ($adaHariIni) {
        $set = $akhir['set'];
    } elseif (!empty($latihan['hari_ini'])) {
        $set = array_map(fn($p) => ['beban' => $p[0], 'rep' => $p[1]], $latihan['hari_ini']);
    } elseif ($sesiLalu) {
        $set = array_map(fn($s) => ['beban' => $s['beban'], 'rep' => ''], $sesiLalu['set']);
    } else {
        $set = [['beban' => '', 'rep' => ''], ['beban' => '', 'rep' => ''], ['beban' => '', 'rep' => '']];
    }
    $bisaHitung = $setKiriman !== null || $adaHariIni || !empty($latihan['hari_ini']);
    if (!$galat && $bisaHitung && !validasi_masukan($latihan, $set)) {
        $hasil = hitung_sesi_berikutnya($latihan, $set, $sesiLalu['set'] ?? []);
    }
    return compact('set', 'galat', 'hasil', 'sesiLalu', 'sebelum');
}

function render_alat(array $semua, string $aktifId, ?array $setKiriman, string $hariIni): string
{
    $latihan = null;
    foreach ($semua as $l) {
        if ($l['id'] === $aktifId) {
            $latihan = $l;
        }
    }
    $latihan ??= $semua[0] ?? null;
    if (!$latihan) {
        return '<p class="alat-kosong">Belum ada latihan. Tekan Atur ulang data contoh untuk memulai lagi.</p>';
    }
    ['set' => $set, 'galat' => $galat, 'hasil' => $hasil, 'sesiLalu' => $sesiLalu, 'sebelum' => $sebelum] = siapkan_alat($latihan, $setKiriman, $hariIni);
    ob_start();
    ?>
    <nav class="daftar-latihan" aria-label="Pilih latihan">
      <p class="label">Latihan</p>
      <ul>
        <?php foreach ($semua as $l): $akhir = end($l['riwayat']); ?>
          <li><a href="?latihan=<?= e($l['id']) ?>#coba" data-latihan="<?= e($l['id']) ?>"<?= $l['id'] === $latihan['id'] ? ' aria-current="true"' : '' ?>>
            <span><?= e($l['nama']) ?></span>
            <span class="kecil"><?= $akhir ? e(format_kg(max(array_column($akhir['set'], 'beban')))) . ' kg' : 'Baru' ?></span>
          </a></li>
        <?php endforeach; ?>
      </ul>
      <button type="button" class="tautan-aksi" data-aksi="tambah-latihan"><?= ikon('plus') ?>Tambah latihan</button>
    </nav>

    <form class="catatan" method="post" action="./#coba" id="form-hitung" novalidate>
      <input type="hidden" name="latihan" value="<?= e($latihan['id']) ?>">
      <div class="judul-latihan">
        <h3><?= e($latihan['nama']) ?></h3>
        <p>Target <?= count($set) ?> set, <?= $latihan['rep_min'] ?> sampai <?= $latihan['rep_maks'] ?> repetisi.
          <?= $sesiLalu ? 'Sesi lalu ' . e(tanggal_panjang($sesiLalu['tanggal'])) . '.' : 'Belum ada riwayat, jadi mulai dari beban yang bisa kamu angkat ' . $latihan['rep_maks'] . ' kali dengan teknik rapi.' ?></p>
      </div>
      <?php if (isset($galat['latihan']) || isset($galat['set'])): ?>
        <p class="galat" role="alert"><?= e($galat['latihan'] ?? $galat['set']) ?></p>
      <?php endif; ?>
      <div class="tabel-set" role="group" aria-label="Set hari ini">
        <div class="kepala-set" aria-hidden="true"><span>Set</span><span>Beban</span><span>Repetisi</span></div>
        <?php foreach (array_values($set) as $i => $s):
            $lalu = $sesiLalu['set'][$i] ?? null;
            $gb = $galat["set.$i.beban"] ?? null;
            $gr = $galat["set.$i.rep"] ?? null; ?>
          <div class="baris-set" data-set>
            <span class="no-set"><?= $i + 1 ?></span>
            <label class="isian<?= $gb ? ' salah' : '' ?>">
              <span class="sr">Beban set <?= $i + 1 ?></span>
              <input name="set[<?= $i ?>][beban]" type="number" inputmode="decimal" step="0.25" min="0.5" max="500" autocomplete="off"
                     placeholder="<?= $sesiLalu ? '' : '40' ?>" value="<?= e($s['beban']) ?>"<?= $gb ? ' aria-invalid="true" aria-describedby="g-' . $i . '-b"' : '' ?>>
              <span class="satuan">kg</span>
            </label>
            <label class="isian kecil-isian<?= $gr ? ' salah' : '' ?>">
              <span class="sr">Repetisi set <?= $i + 1 ?></span>
              <input name="set[<?= $i ?>][rep]" type="number" inputmode="numeric" step="1" min="0" max="100" autocomplete="off"
                     placeholder="<?= $latihan['rep_maks'] ?>" value="<?= e($s['rep']) ?>"<?= $gr ? ' aria-invalid="true" aria-describedby="g-' . $i . '-r"' : '' ?>>
              <span class="satuan">rep</span>
            </label>
            <span class="sesi-lalu"><?= $lalu ? 'Sesi lalu ' . e(format_kg((float) $lalu['beban'])) . ' × ' . (int) $lalu['rep'] : 'Belum ada riwayat' ?></span>
            <button type="button" class="hapus-set" data-aksi="hapus-set" aria-label="Hapus set <?= $i + 1 ?>"><?= ikon('x') ?></button>
            <?php foreach ([['b', $gb], ['r', $gr]] as [$k, $msg]): if ($msg): ?>
              <p class="galat galat-set" id="g-<?= $i ?>-<?= $k ?>"><?= ikon('alert') ?><?= e($msg) ?></p>
            <?php endif; endforeach; ?>
          </div>
        <?php endforeach; ?>
      </div>
      <button type="button" class="tautan-aksi" data-aksi="tambah-set"><?= ikon('plus') ?>Tambah set</button>
      <button type="submit" class="tombol utama">Hitung beban berikutnya</button>
    </form>

    <div class="hasil" id="hasil" aria-live="polite" data-aksi-hasil="<?= e($hasil['aksi'] ?? '') ?>">
      <p class="label">Sesi berikutnya</p>
      <?php if ($hasil): ?>
        <p class="angka"><span class="nilai"><?= e(format_kg($hasil['beban'])) ?></span> <span class="unit">kg</span></p>
        <p class="tren tren-<?= e($hasil['aksi']) ?>"><?= ikon($hasil['aksi'] === 'turun' ? 'down' : ($hasil['aksi'] === 'naik' ? 'up' : 'flat')) ?>
          <?= $hasil['aksi'] === 'naik' ? 'Naik ' . e(format_kg($hasil['selisih'])) . ' kg' : ($hasil['aksi'] === 'turun' ? 'Turun ' . e(format_kg(-$hasil['selisih'])) . ' kg' : 'Beban tetap') ?>,
          <?= count($set) ?> set mulai dari <?= (int) $hasil['rep_target'] ?> repetisi</p>
        <?= render_barbel($hasil['piring']) ?>
        <hr>
        <p class="alasan"><?= e($hasil['alasan']) ?></p>
        <?= render_grafik($sebelum, $set, $hasil) ?>
      <?php elseif ($galat): ?>
        <h4>Belum bisa dihitung</h4>
        <p>Ada isian yang perlu diperbaiki di kiri. Perbaiki atau hapus set itu, lalu tekan Hitung beban berikutnya lagi.</p>
        <?php if (!empty($latihan['saran_terakhir'])): $sr = $latihan['saran_terakhir']; ?>
          <div class="saran-terakhir"><p class="label">Saran terakhir yang tersimpan</p>
            <p><?= e(format_kg($sr['beban'])) ?> kg, mulai dari <?= (int) $sr['rep_target'] ?> repetisi<?= $sr['tanggal'] ? '. Dihitung ' . e(tanggal_panjang($sr['tanggal'])) : '' ?>.</p></div>
        <?php endif; ?>
      <?php else: ?>
        <h4>Belum ada saran</h4>
        <p>Catat set hari ini, lalu tekan Hitung beban berikutnya. Saran untuk sesi depan muncul di sini, lengkap dengan piring yang perlu dipasang.</p>
        <?= render_barbel(['per_sisi' => [], 'sisa_per_sisi' => 0]) ?>
        <hr>
        <p class="redup">Grafik riwayat muncul setelah sesi pertama dihitung.</p>
      <?php endif; ?>
    </div>
    <?php
    return (string) ob_get_clean();
}

/** Riwayat sesi latihan aktif, terbaru di atas. Tombol hapus dijalankan app.js (data ada di browser). */
function render_riwayat(array $semua, string $aktifId): string
{
    $latihan = current(array_filter($semua, fn($l) => $l['id'] === $aktifId)) ?: ($semua[0] ?? null);
    if (!$latihan) {
        return '<p class="alat-kosong">Belum ada latihan.</p>';
    }
    $angka = fn(float $v) => number_format($v, fmod($v, 1) ? 2 : 0, ',', '.');
    ob_start(); ?>
    <nav class="daftar-latihan" aria-label="Pilih latihan untuk riwayat">
      <p class="label">Latihan</p>
      <ul>
        <?php foreach ($semua as $l): ?>
          <li><a href="?latihan=<?= e($l['id']) ?>#riwayat" data-latihan="<?= e($l['id']) ?>"<?= $l['id'] === $latihan['id'] ? ' aria-current="true"' : '' ?>>
            <span><?= e($l['nama']) ?></span><span class="kecil"><?= count($l['riwayat']) ?> sesi</span></a></li>
        <?php endforeach; ?>
      </ul>
    </nav>
    <div class="isi-riwayat">
      <div class="judul-latihan">
        <h3><?= e($latihan['nama']) ?></h3>
        <p><?= $latihan['riwayat'] ? count($latihan['riwayat']) . ' sesi tersimpan di browser ini. Hapus sesi yang salah catat agar saran berikutnya tetap tepat.' : 'Belum ada sesi. Sesi tersimpan otomatis setiap kali kamu menekan Hitung beban berikutnya.' ?></p>
      </div>
      <?php if ($latihan['riwayat']): ?>
        <table class="tabel-riwayat">
          <thead><tr><th scope="col">Tanggal</th><th scope="col">Beban × repetisi</th><th scope="col">Beban acuan</th><th scope="col">Volume</th><th scope="col"><span class="sr">Aksi</span></th></tr></thead>
          <tbody>
            <?php foreach (array_reverse($latihan['riwayat']) as $s):
                $acuan = max(array_map(fn($x) => (float) $x['beban'], $s['set']));
                $volume = array_sum(array_map(fn($x) => (float) $x['beban'] * (int) $x['rep'], $s['set'])); ?>
              <tr>
                <td><?= e(tanggal_panjang($s['tanggal'])) ?></td>
                <td><?= e(count(array_unique(array_map('floatval', array_column($s['set'], 'beban')))) === 1
                    ? format_kg($acuan) . ' kg × ' . implode(', ', array_map('intval', array_column($s['set'], 'rep')))
                    : implode(', ', array_map(fn($x) => format_kg((float) $x['beban']) . ' × ' . (int) $x['rep'], $s['set']))) ?></td>
                <td class="kanan"><?= e(format_kg($acuan)) ?> kg</td>
                <td class="kanan"><?= e($angka($volume)) ?> kg</td>
                <td><button type="button" class="hapus-set" data-aksi="hapus-sesi" data-tanggal="<?= e($s['tanggal']) ?>" aria-label="Hapus sesi <?= e(tanggal_panjang($s['tanggal'])) ?>"><?= ikon('x') ?></button></td>
              </tr>
            <?php endforeach; ?>
          </tbody>
        </table>
        <p class="redup kecil-teks"><span class="kolom-acuan">Beban acuan adalah beban terbesar di sesi itu. </span>Volume adalah jumlah beban × repetisi semua set.</p>
      <?php endif; ?>
    </div>
    <?php return (string) ob_get_clean();
}

/** Kalkulator piring: total beban jadi susunan piring per sisi. $total null = belum diisi. */
function render_kalkulator(?string $total): string
{
    $galat = $total === null ? null : validasi_total($total);
    $piring = $total !== null && !$galat ? susunan_piring((float) $total) : null;
    ob_start(); ?>
    <form class="catatan" method="get" action="./#piring" id="form-piring" novalidate>
      <div class="judul-latihan">
        <h3>Total beban di barbel</h3>
        <p>Termasuk batang 20 kg. Piring yang dipakai: 25, 20, 15, 10, 5, 2,5, dan 1,25 kg.</p>
      </div>
      <label class="isian<?= $galat ? ' salah' : '' ?>">
        <span class="sr">Total beban</span>
        <input name="total" type="number" inputmode="decimal" step="0.25" min="20" max="500" autocomplete="off" placeholder="62,5" value="<?= e($total ?? '') ?>"<?= $galat ? ' aria-invalid="true" aria-describedby="galat-piring"' : '' ?>>
        <span class="satuan">kg</span>
      </label>
      <?php if ($galat): ?><p class="galat" id="galat-piring" role="alert"><?= ikon('alert') ?><?= e($galat) ?></p><?php endif; ?>
      <button type="submit" class="tombol utama">Hitung piring</button>
      <div class="contoh-cepat"><span class="label">Coba cepat</span>
        <?php foreach ([47.5, 80, 100, 142.5] as $kg): ?><button type="submit" name="total" value="<?= $kg ?>"><?= e(format_kg($kg)) ?> kg</button><?php endforeach; ?>
      </div>
    </form>
    <div class="hasil" aria-live="polite">
      <p class="label">Pasang di tiap sisi</p>
      <?php if ($piring): ?>
        <p class="angka"><span class="nilai"><?= e(format_kg(((float) $total - BATANG_KG) / 2)) ?></span> <span class="unit">kg per sisi</span></p>
        <?= render_barbel($piring) ?>
        <hr>
        <p class="alasan"><?= e(format_kg((float) $total)) ?> kg dikurangi batang 20 kg, lalu dibagi dua sisi. Piring dipilih dari yang terberat agar jumlahnya paling sedikit.</p>
      <?php else: ?>
        <h4><?= $galat ? 'Belum bisa dihitung' : 'Belum ada hitungan' ?></h4>
        <p><?= $galat ? 'Perbaiki total beban di kiri, lalu tekan Hitung piring lagi.' : 'Isi total beban, lalu tekan Hitung piring.' ?></p>
      <?php endif; ?>
    </div>
    <?php return (string) ob_get_clean();
}

function render_barbel(array $piring): string
{
    $kelas = fn($p) => 'p' . str_replace('.', '-', (string) $p);
    $pp = $piring['per_sisi'];
    $kiri = implode('', array_map(fn($p) => '<i class="piring ' . $kelas($p) . '"></i>', array_reverse($pp)));
    $kanan = implode('', array_map(fn($p) => '<i class="piring ' . $kelas($p) . '"></i>', $pp));
    $hitung = array_count_values(array_map('strval', $pp));
    $legenda = $pp ? 'Per sisi' : 'Batang kosong 20 kg';
    ob_start(); ?>
    <div class="barbel" role="img" aria-label="<?= e($pp ? 'Pasang per sisi: ' . implode(', ', array_map(fn($p, $n) => format_kg((float) $p) . ' kg' . ($n > 1 ? " × $n" : ''), array_keys($hitung), $hitung)) : 'Batang kosong 20 kg') ?>">
      <i class="ujung"></i><?= $kiri ?><i class="kerah"></i><i class="batang"></i><i class="kerah"></i><?= $kanan ?><i class="ujung"></i>
    </div>
    <p class="legenda"><span class="redup"><?= $legenda ?></span>
      <?php foreach ($hitung as $p => $n): ?><span><i class="titik <?= $kelas($p) ?>"></i><?= e(format_kg((float) $p)) ?> kg<?= $n > 1 ? " × $n" : '' ?></span><?php endforeach; ?>
      <?php if ($pp): ?><span class="redup">Batang 20 kg</span><?php endif; ?>
    </p>
    <?php if ($piring['sisa_per_sisi'] > 0): ?><p class="redup">Sisa <?= e(format_kg($piring['sisa_per_sisi'])) ?> kg per sisi tidak bisa dipasang dengan piring standar.</p><?php endif;
    return (string) ob_get_clean();
}

function render_grafik(array $sebelum, array $setHariIni, array $hasil): string
{
    $titik = array_map(fn($s) => ['v' => max(array_map('floatval', array_column($s['set'], 'beban'))), 'l' => date('j/n', strtotime($s['tanggal']))], array_slice($sebelum, -5));
    $titik[] = ['v' => $hasil['beban_sekarang'], 'l' => 'Hari ini'];
    $titik[] = ['v' => $hasil['beban'], 'l' => 'Depan', 'depan' => true];
    $vs = array_column($titik, 'v');
    [$lo, $hi] = [min($vs), max($vs)];
    ob_start(); ?>
    <figure class="grafik">
      <figcaption class="label">Beban 5 sesi terakhir, hari ini, dan sesi depan</figcaption>
      <ol>
        <?php foreach ($titik as $t): $h = 24 + ($hi > $lo ? ($t['v'] - $lo) / ($hi - $lo) : 1) * 64; ?>
          <li<?= !empty($t['depan']) ? ' class="depan"' : '' ?>><span class="v"><?= e(format_kg($t['v'])) ?></span><i style="height:<?= round($h) ?>px"></i><span class="l"><?= e($t['l']) ?></span></li>
        <?php endforeach; ?>
      </ol>
    </figure>
    <?php return (string) ob_get_clean();
}

/** Ikon Lucide (ISC) sebagai SVG inline, dekoratif. */
function ikon(string $n): string
{
    $p = [
        'plus' => '<path d="M5 12h14M12 5v14"/>',
        'x' => '<path d="M18 6 6 18M6 6l12 12"/>',
        'alert' => '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
        'up' => '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
        'down' => '<path d="m22 17-8.5-8.5-5 5L2 7"/><path d="M16 17h6v-6"/>',
        'flat' => '<path d="M5 12h14"/>',
        'reset' => '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
        'menu' => '<path d="M4 6h16M4 12h16M4 18h16"/>',
        'note' => '<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4M2 10h4M2 14h4M2 18h4"/><path d="M21.38 5.63a1 1 0 0 0-3-3L13 8v3h3z"/>',
        'scale' => '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
        'github' => '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    ][$n] ?? '';
    return '<svg class="ikon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' . $p . '</svg>';
}

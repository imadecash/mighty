<?php
// Basis Path Testing hitung_sesi_berikutnya(): jalankan tiap jalur, rekam baris yang dieksekusi (phpdbg oplog),
// turunkan urutan simpul CFG yang dilewati, lalu bandingkan dengan jalur dan hasil yang diharapkan.
// Jalankan:  phpdbg -qrr tests/jalur_hitung.php [berkas-progresi.php] [keluaran.json]
// Tanpa argumen menguji htdocs/lib/progresi.php. Simpul mengikuti CFG di laporan UAS.
declare(strict_types=1);

$berkas = realpath($argv[1] ?? __DIR__ . '/../htdocs/lib/progresi.php');
$keluaran = $argv[2] ?? null;
require $berkas;
$src = file($berkas);
$baris = function (string $pola) use ($src): ?int {
    foreach ($src as $i => $l) if (str_contains($l, $pola)) return $i + 1;
    return null;
};
$L = [
    'if' => $baris('if (min($reps) >= $maks)'),
    'ternary' => $baris("=== 'bawah' ? 5.0 : 2.5"),
    'cap' => $baris('if ($beban + $naik > BEBAN_MAKS)'),       // hanya ada setelah perbaikan
    'naik' => $baris("'aksi' => 'naik'"),
    'elseif' => $baris('elseif (di_bawah_batas('),
    'turun' => $baris("'aksi' => 'turun'"),
    'tetap' => $baris("'rep_target' => min(\$maks"),
    'akhir' => $baris("\$hasil['selisih']"),
];
$fungsiBatas = $baris('function di_bawah_batas(');
$L['benar'] = $fungsiBatas + array_search(true, array_map(fn($l) => str_contains($l, 'return true;'), array_slice($src, $fungsiBatas - 1)), true);
$L['salah'] = $fungsiBatas + array_search(true, array_map(fn($l) => str_contains($l, 'return false;'), array_slice($src, $fungsiBatas - 1)), true);
$diperbaiki = $L['cap'] !== null;

// Nomor simpul: CFG awal (versi UTS) 12 simpul, CFG setelah perbaikan 14 simpul.
$S = $diperbaiki
    ? ['masuk' => 1, 'if' => 2, 'ternary' => 3, 'n5' => 4, 'n25' => 5, 'cap' => 6, 'naik' => 7, 'batas' => 8, 'A' => 9, 'B' => 10, 'C' => 11, 'turun' => 12, 'tetap' => 13, 'keluar' => 14]
    : ['masuk' => 1, 'if' => 2, 'ternary' => 3, 'n5' => 4, 'n25' => 5, 'naik' => 6, 'A' => 7, 'B' => 8, 'C' => 9, 'turun' => 10, 'tetap' => 11, 'keluar' => 12];

function jalur_dari_oplog(array $op, array $L, array $S, bool $diperbaiki): array
{
    $j = [$S['masuk'], $S['if']];
    if (isset($op[$L['ternary']])) {
        // Cabang benar operator ?: mengeksekusi satu instruksi lompat tambahan (5 opcode, cabang salah 4).
        $j[] = $S['ternary'];
        $j[] = $op[$L['ternary']] >= 5 ? $S['n5'] : $S['n25'];
        if ($diperbaiki) { $j[] = $S['cap']; $j[] = isset($op[$L['naik']]) ? $S['naik'] : $S['batas']; }
        else $j[] = $S['naik'];
    } else {
        // Syarat A && B && C dibaca dari hasil di_bawah_batas(): jumlah return true / return false.
        $benar = $op[$L['benar']] ?? 0; $salah = $op[$L['salah']] ?? 0;
        $j[] = $S['A'];
        if ($benar >= 1) {
            $j[] = $S['B'];
            if ($benar + $salah >= 2) { $j[] = $S['C']; $j[] = $benar === 2 ? $S['turun'] : $S['tetap']; }
            else $j[] = $S['tetap'];
        } else $j[] = $S['tetap'];
    }
    $j[] = $S['keluar'];
    return $j;
}

$set = fn(float $b, int ...$r) => array_map(fn($x) => ['beban' => $b, 'rep' => $x], $r);
$atas = ['kelompok' => 'atas', 'rep_min' => 6, 'rep_maks' => 8];
$bawah = ['kelompok' => 'bawah', 'rep_min' => 6, 'rep_maks' => 8];
$dl = ['kelompok' => 'bawah', 'rep_min' => 4, 'rep_maks' => 6];
// Masukan sama dengan uji lewat antarmuka (data contoh): sesi lalu Bench 60 × 8,8,7; Squat 90 × 6,6,6; Deadlift 110 × 4,3.
// Hasil yang diharapkan ditulis dari spesifikasi sebelum uji dijalankan; jalur memakai nomor CFG versi yang diuji.
$kasus = [
    ['P1', 'Squat 90 kg × 8, 8, 8', $bawah, $set(90, 8, 8, 8), $set(90, 6, 6, 6), ['naik', 95.0, 6], $diperbaiki ? [1, 2, 3, 4, 6, 7, 14] : [1, 2, 3, 4, 6, 12]],
    ['P2', 'Bench Press 60 kg × 8, 8, 8', $atas, $set(60, 8, 8, 8), $set(60, 8, 8, 7), ['naik', 62.5, 6], $diperbaiki ? [1, 2, 3, 5, 6, 7, 14] : [1, 2, 3, 5, 6, 12]],
    ['P3', 'Bench Press 60 kg × 8, 8, 7', $atas, $set(60, 8, 8, 7), $set(60, 8, 8, 7), ['tetap', 60.0, 8], $diperbaiki ? [1, 2, 9, 13, 14] : [1, 2, 7, 11, 12]],
    ['P4', 'Latihan baru tanpa riwayat, 40 kg × 8, 8, 5', $bawah, $set(40, 8, 8, 5), [], ['tetap', 40.0, 6], $diperbaiki ? [1, 2, 9, 10, 13, 14] : [1, 2, 7, 8, 11, 12]],
    ['P5', 'Bench Press 60 kg × 8, 8, 5', $atas, $set(60, 8, 8, 5), $set(60, 8, 8, 7), ['tetap', 60.0, 6], $diperbaiki ? [1, 2, 9, 10, 11, 13, 14] : [1, 2, 7, 8, 9, 11, 12]],
    ['P6', 'Deadlift 110 kg × 4, 3', $dl, $set(110, 4, 3), $set(110, 4, 3), ['turun', 97.5, 4], $diperbaiki ? [1, 2, 9, 10, 11, 12, 14] : [1, 2, 7, 8, 9, 10, 12]],
    // Spesifikasi: saran tidak boleh melebihi batas isian 500 kg; bila kenaikan melewatinya, beban tetap.
    ['P7', 'Bench Press 500 kg × 8, 8, 8', $atas, $set(500, 8, 8, 8), $set(60, 8, 8, 7), ['tetap', 500.0, 8], $diperbaiki ? [1, 2, 3, 5, 6, 8, 14] : null],
];

$hasil = [];
$gagal = 0;
printf("Berkas: %s (%s)\n", $berkas, $diperbaiki ? 'setelah perbaikan, CFG 14 simpul' : 'versi UTS, CFG 12 simpul');
foreach ($kasus as [$id, $ket, $lat, $hariIni, $lalu, $harap, $jalurHarap]) {
    phpdbg_start_oplog();
    $h = hitung_sesi_berikutnya($lat, $hariIni, $lalu);
    $op = phpdbg_end_oplog();
    $op = $op[$berkas] ?? [];
    $jalur = jalur_dari_oplog($op, $L, $S, $diperbaiki);
    $aktual = [$h['aksi'], $h['beban'], $h['rep_target']];
    $lulusHasil = $aktual === $harap;
    $lulusJalur = $jalurHarap === null || $jalur === $jalurHarap;
    $lulus = $lulusHasil && $lulusJalur;
    $gagal += $lulus ? 0 : 1;
    $barisFungsi = array_values(array_filter(array_keys($op), fn($n) => $n >= $L['if'] - 7 && $n <= $L['akhir'] + 3 || $n === $L['benar'] || $n === $L['salah']));
    sort($barisFungsi);
    $hasil[] = ['id' => $id, 'masukan' => $ket, 'harap' => $harap, 'aktual' => $aktual, 'alasan' => $h['alasan'],
        'jalur_harap' => $jalurHarap, 'jalur_aktual' => $jalur, 'baris' => $barisFungsi,
        'di_bawah_batas' => ['true' => $op[$L['benar']] ?? 0, 'false' => $op[$L['salah']] ?? 0], 'lulus' => $lulus];
    printf("%s %-44s jalur %-28s hasil %s %s kg target %d -> %s\n", $id, $ket, implode('-', $jalur), $h['aksi'], format_kg($h['beban']), $h['rep_target'],
        $lulus ? 'LULUS' : 'GAGAL (diharapkan ' . $harap[0] . ' ' . format_kg($harap[1]) . ' kg target ' . $harap[2] . ')');
}
if ($keluaran) {
    @mkdir(dirname($keluaran), 0777, true);
    file_put_contents($keluaran, json_encode(['berkas' => basename($berkas), 'diperbaiki' => $diperbaiki, 'baris_kunci' => $L, 'waktu' => date('c'), 'hasil' => $hasil], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
}
echo $gagal ? "$gagal jalur GAGAL\n" : "OK: semua jalur lulus\n";
exit($gagal ? 1 : 0);

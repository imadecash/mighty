<?php
// Data contoh: 5 latihan, 6 sesi riwayat masing-masing, dan isian "hari ini" yang menunjukkan
// ketiga aturan (Bench naik, Squat tetap, Deadlift turun). Disalin ke localStorage saat pertama dibuka.
declare(strict_types=1);

$tanggal = ['2026-11-20', '2026-11-24', '2026-11-27', '2026-12-01', '2026-12-04', '2026-12-08'];
$sesi = fn(array $isi) => array_map(
    fn($t, $s) => ['tanggal' => $t, 'set' => array_map(fn($r) => ['beban' => $s[0], 'rep' => $r], $s[1])],
    $tanggal, $isi
);

return [
    ['id' => 'bench', 'nama' => 'Bench Press', 'kelompok' => 'atas', 'rep_min' => 6, 'rep_maks' => 8,
     'riwayat' => $sesi([[55, [8, 8, 8]], [57.5, [7, 6, 6]], [57.5, [8, 7, 7]], [57.5, [8, 8, 8]], [60, [7, 6, 6]], [60, [8, 8, 7]]]),
     'hari_ini' => [[60, 8], [60, 8], [60, 8]]],
    ['id' => 'squat', 'nama' => 'Squat', 'kelompok' => 'bawah', 'rep_min' => 6, 'rep_maks' => 8,
     'riwayat' => $sesi([[75, [8, 8, 8]], [80, [7, 7, 6]], [80, [8, 8, 8]], [85, [6, 6, 6]], [85, [8, 8, 8]], [90, [6, 6, 6]]]),
     'hari_ini' => [[90, 7], [90, 7], [90, 6]]],
    ['id' => 'deadlift', 'nama' => 'Deadlift', 'kelompok' => 'bawah', 'rep_min' => 4, 'rep_maks' => 6,
     'riwayat' => $sesi([[95, [6, 6]], [100, [5, 5]], [100, [6, 6]], [105, [5, 4]], [110, [4, 4]], [110, [4, 3]]]),
     'hari_ini' => [[110, 3], [110, 3]]],
    ['id' => 'ohp', 'nama' => 'Overhead Press', 'kelompok' => 'atas', 'rep_min' => 6, 'rep_maks' => 8,
     'riwayat' => $sesi([[32.5, [8, 8, 8]], [35, [6, 6, 6]], [35, [7, 7, 6]], [35, [8, 8, 8]], [37.5, [6, 6, 5]], [37.5, [7, 7, 7]]]),
     'hari_ini' => [[37.5, 8], [37.5, 8], [37.5, 8]]],
    ['id' => 'row', 'nama' => 'Barbell Row', 'kelompok' => 'atas', 'rep_min' => 8, 'rep_maks' => 10,
     'riwayat' => $sesi([[47.5, [10, 10, 10]], [50, [9, 8, 8]], [50, [10, 10, 10]], [52.5, [8, 8, 8]], [52.5, [10, 10, 10]], [55, [9, 8, 8]]]),
     'hari_ini' => [[55, 10], [55, 9], [55, 9]]],
];

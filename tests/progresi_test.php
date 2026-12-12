<?php
// Jalankan: php tests/progresi_test.php
declare(strict_types=1);
ini_set('zend.assertions', '1');
ini_set('assert.exception', '1');
require __DIR__ . '/../htdocs/lib/progresi.php';

$atas = ['kelompok' => 'atas', 'rep_min' => 6, 'rep_maks' => 8];
$bawah = ['kelompok' => 'bawah', 'rep_min' => 6, 'rep_maks' => 8];
$set = fn(float $b, int ...$r) => array_map(fn($x) => ['beban' => $b, 'rep' => $x], $r);

// Naik: semua set di batas atas
$h = hitung_sesi_berikutnya($atas, $set(60, 8, 8, 8));
assert($h['aksi'] === 'naik' && $h['beban'] === 62.5 && $h['rep_target'] === 6);
assert($h['piring']['per_sisi'] === [20, 1.25]);
assert(hitung_sesi_berikutnya($bawah, $set(90, 8, 8, 8))['beban'] === 95.0);

// Batas 500 kg (UAS): kenaikan yang melewati batas isian tidak diberikan, beban tetap
$h = hitung_sesi_berikutnya($atas, $set(500, 8, 8, 8));
assert($h['aksi'] === 'tetap' && $h['beban'] === 500.0 && $h['rep_target'] === 8);
assert(hitung_sesi_berikutnya($atas, $set(497.5, 8, 8, 8))['beban'] === 500.0); // tepat 500 masih naik
assert(hitung_sesi_berikutnya($bawah, $set(497.5, 8, 8, 8))['aksi'] === 'tetap');

// Tetap: belum semua set di batas atas
$h = hitung_sesi_berikutnya($atas, $set(60, 8, 8, 7));
assert($h['aksi'] === 'tetap' && $h['beban'] === 60.0 && $h['rep_target'] === 8);

// Turun hanya jika dua sesi berturut-turut di bawah batas bawah
assert(hitung_sesi_berikutnya($atas, $set(60, 5, 5, 4))['aksi'] === 'tetap');
$h = hitung_sesi_berikutnya($atas, $set(60, 5, 5, 4), $set(60, 5, 4, 4));
assert($h['aksi'] === 'turun' && $h['beban'] === 52.5);
assert(hitung_sesi_berikutnya($atas, $set(20, 3), $set(20, 3))['beban'] === 20.0); // tidak di bawah batang

// Piring
assert(susunan_piring(20)['per_sisi'] === []);

// Batas beban per set 0,5 sampai 500 kg (kasus BVA B1-B6)
foreach ([0.5, 0.75, 499.75, 500] as $b) assert(validasi_masukan($atas, $set($b, 8)) === []);
foreach ([0.25, 500.25] as $b) assert(isset(validasi_masukan($atas, $set($b, 8))['set.0.beban']));

// Kalkulator piring: total 20 sampai 500 kg
assert(validasi_total('20') === null && validasi_total('500') === null);
assert(validasi_total('19.75') !== null && validasi_total('500.25') !== null && validasi_total('') !== null && validasi_total('abc') !== null);
assert(susunan_piring(142.5)['per_sisi'] === [25, 25, 10, 1.25]);
assert(susunan_piring(21)['sisa_per_sisi'] === 0.5);

// Validasi
assert(validasi_masukan($atas, $set(60, 8, 8)) === []);
$g = validasi_masukan($atas, [['beban' => 60, 'rep' => 8], ['beban' => 60, 'rep' => ''], ['beban' => -1, 'rep' => 8]]);
assert(isset($g['set.1.rep'], $g['set.2.beban']) && count($g) === 2);
assert(isset(validasi_masukan(['kelompok' => 'atas', 'rep_min' => 9, 'rep_maks' => 8], $set(60, 8))['latihan']));
assert(isset(validasi_masukan($atas, [])['set']));
assert(format_kg(62.5) === '62,5' && format_kg(60.0) === '60');

echo "OK: semua tes lulus\n";

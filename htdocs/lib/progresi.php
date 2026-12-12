<?php
// Logika inti Mighty: aturan double progression + susunan piring barbel.
declare(strict_types=1);

const BATANG_KG = 20.0;
const PIRING_KG = [25, 20, 15, 10, 5, 2.5, 1.25];
const LANGKAH_KG = 2.5; // kenaikan terkecil yang bisa dipasang (2 x 1,25 kg)
const BEBAN_MAKS = 500.0; // batas isian beban; saran juga tidak boleh melewatinya

/**
 * Validasi masukan dari pengguna (batas kepercayaan: semua datang dari browser).
 * Mengembalikan daftar pesan galat per kolom, kosong jika valid.
 */
function validasi_masukan(array $latihan, array $set): array
{
    $galat = [];
    $min = $latihan['rep_min'] ?? null;
    $maks = $latihan['rep_maks'] ?? null;
    if (!is_int($min) || !is_int($maks) || $min < 1 || $maks > 50 || $min > $maks) {
        $galat['latihan'] = 'Rentang repetisi tidak valid. Isi batas bawah 1 sampai 50 dan tidak lebih besar dari batas atas.';
    }
    if (!in_array($latihan['kelompok'] ?? null, ['atas', 'bawah'], true)) {
        $galat['latihan'] = 'Pilih bagian tubuh: atas atau bawah.';
    }
    if ($set === [] || count($set) > 20) {
        $galat['set'] = 'Isi 1 sampai 20 set.';
        return $galat;
    }
    foreach (array_values($set) as $i => $s) {
        $n = $i + 1;
        $beban = $s['beban'] ?? null;
        $rep = $s['rep'] ?? null;
        if (!is_numeric($beban) || $beban < 0.5 || $beban > BEBAN_MAKS) {
            $galat["set.$i.beban"] = "Isi beban set $n antara 0,5 dan 500 kg.";
        }
        if ($rep === null || $rep === '') {
            $galat["set.$i.rep"] = "Isi repetisi set $n. Kalau set ini tidak dikerjakan, hapus dengan tombol ×.";
        } elseif (filter_var($rep, FILTER_VALIDATE_INT, ['options' => ['min_range' => 0, 'max_range' => 100]]) === false) {
            $galat["set.$i.rep"] = "Repetisi set $n harus bilangan bulat 0 sampai 100.";
        }
    }
    return $galat;
}

/** Sesi dianggap di bawah batas bawah jika ada satu set dengan repetisi kurang dari rep_min. */
function di_bawah_batas(array $set, int $repMin): bool
{
    foreach ($set as $s) {
        if ((int) $s['rep'] < $repMin) {
            return true;
        }
    }
    return false;
}

/**
 * Hitung beban sesi berikutnya.
 * $latihan: ['kelompok' => 'atas'|'bawah', 'rep_min' => int, 'rep_maks' => int]
 * $set: set hari ini, [['beban' => float, 'rep' => int], ...] (sudah divalidasi)
 * $sesiLalu: set sesi sebelumnya (untuk cek deload), boleh kosong.
 */
function hitung_sesi_berikutnya(array $latihan, array $set, array $sesiLalu = []): array
{
    $min = $latihan['rep_min'];
    $maks = $latihan['rep_maks'];
    $beban = max(array_map(fn($s) => (float) $s['beban'], $set));
    $reps = array_map(fn($s) => (int) $s['rep'], $set);

    if (min($reps) >= $maks) {
        $naik = $latihan['kelompok'] === 'bawah' ? 5.0 : 2.5;
        if ($beban + $naik > BEBAN_MAKS) {
            // Perbaikan UAS: saran tidak boleh melewati batas isian, karena saran itu harus bisa dicatat di sesi berikutnya.
            $hasil = ['aksi' => 'tetap', 'beban' => $beban, 'rep_target' => $maks,
                'alasan' => sprintf('Semua set mencapai %d repetisi, tetapi kenaikan %s kg akan melewati batas %s kg. Beban tetap.', $maks, format_kg($naik), format_kg(BEBAN_MAKS))];
        } else {
            $hasil = ['aksi' => 'naik', 'beban' => $beban + $naik, 'rep_target' => $min,
                'alasan' => sprintf('Semua set mencapai %d repetisi, batas atas target. Beban naik %s kg dan repetisi kembali ke %d.', $maks, format_kg($naik), $min)];
        }
    } elseif (di_bawah_batas($set, $min) && $sesiLalu !== [] && di_bawah_batas($sesiLalu, $min)) {
        // ponytail: dibulatkan ke bawah ke kelipatan 2,5 kg agar bisa dipasang dengan piring standar.
        $baru = max(BATANG_KG, floor($beban * 0.9 / LANGKAH_KG) * LANGKAH_KG);
        $hasil = ['aksi' => 'turun', 'beban' => $baru, 'rep_target' => $min,
            'alasan' => sprintf('Dua sesi berturut-turut ada set di bawah %d repetisi. Beban turun sekitar 10%% supaya badan pulih, lalu bangun lagi dari %d repetisi.', $min, $min)];
    } else {
        $hasil = ['aksi' => 'tetap', 'beban' => $beban, 'rep_target' => min($maks, min($reps) + 1),
            'alasan' => sprintf('Belum semua set mencapai %d repetisi. Beban tetap, coba tambah satu repetisi di set yang paling sedikit.', $maks)];
    }
    $hasil['selisih'] = $hasil['beban'] - $beban;
    $hasil['beban_sekarang'] = $beban;
    $hasil['piring'] = susunan_piring($hasil['beban']);
    return $hasil;
}

/** Piring per sisi untuk total beban (batang 20 kg). Sisa yang tidak bisa dipasang dilaporkan. */
function susunan_piring(float $total): array
{
    $sisi = (int) round(max(0, $total - BATANG_KG) / 2 * 100); // dalam 0,01 kg agar bebas galat float
    $piring = [];
    foreach (PIRING_KG as $p) {
        $u = (int) round($p * 100);
        while ($sisi >= $u) {
            $piring[] = $p;
            $sisi -= $u;
        }
    }
    return ['per_sisi' => $piring, 'sisa_per_sisi' => $sisi / 100];
}

/** Kalkulator piring: total beban dari batang kosong (20 kg) sampai 500 kg. Null = valid. */
function validasi_total(mixed $total): ?string
{
    return is_numeric($total) && $total >= BATANG_KG && $total <= BEBAN_MAKS ? null : 'Isi total beban antara 20 dan 500 kg. 20 kg berarti batang kosong.';
}

function format_kg(float $kg): string
{
    return str_replace('.', ',', (string) round($kg, 2));
}

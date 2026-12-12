<?php
// Endpoint JSON untuk alat. POST {aksi:'hitung'|'tampil'|'piring' (+ total), aktif, latihan:[...], set:[{beban,rep}], hari_ini:'YYYY-MM-DD'}
// Balasan: {html, riwayat, hasil|null, galat|null}; aksi piring: {html}. Data latihan disimpan di browser pengguna (localStorage).
declare(strict_types=1);
require __DIR__ . '/lib/tampilan.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function balas(int $kode, array $isi): never
{
    http_response_code($kode);
    echo json_encode($isi, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    balas(405, ['galat' => ['umum' => 'Gunakan metode POST.']]);
}
$data = json_decode((string) file_get_contents('php://input', false, null, 0, 65536), true);
if (!is_array($data)) {
    balas(400, ['galat' => ['umum' => 'Data tidak terbaca. Muat ulang halaman lalu coba lagi.']]);
}

if (($data['aksi'] ?? '') === 'piring') {
    $total = is_scalar($data['total'] ?? null) ? (string) $data['total'] : '';
    balas(validasi_total($total) ? 422 : 200, ['html' => render_kalkulator($total)]);
}

$semua = bersihkan_latihan($data['latihan'] ?? []);
$aktif = (string) ($data['aktif'] ?? '');
$hariIni = preg_match('/^\d{4}-\d{2}-\d{2}$/', (string) ($data['hari_ini'] ?? '')) ? $data['hari_ini'] : date('Y-m-d');
$set = null;
if (($data['aksi'] ?? '') === 'hitung') {
    $set = array_values(array_filter(is_array($data['set'] ?? null) ? array_slice($data['set'], 0, 21) : [], 'is_array'));
}

$latihan = current(array_filter($semua, fn($l) => $l['id'] === $aktif)) ?: null;
$info = $latihan ? siapkan_alat($latihan, $set, $hariIni) : ['hasil' => null, 'galat' => []];
balas($info['galat'] ? 422 : 200, [
    'html' => render_alat($semua, $aktif, $set, $hariIni),
    'riwayat' => render_riwayat($semua, $aktif),
    'hasil' => $info['hasil'],
    'galat' => $info['galat'] ?: null,
]);

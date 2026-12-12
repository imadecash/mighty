// Uji interaksi di Chrome headless (tanpa dependensi). Jalankan server dulu:
//   php -S 127.0.0.1:8000 -t htdocs     lalu     node tests/e2e.mjs [url]
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const URL_APP = process.argv[2] || 'http://127.0.0.1:8000/';
const chrome = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find((p) => p && existsSync(p));
const profil = mkdtempSync(join(tmpdir(), 'mighty-e2e-'));
const proc = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profil}`, '--no-first-run', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const wsUrl = await new Promise((ok) => proc.stderr.on('data', (d) => { const m = String(d).match(/ws:\/\/\S+/); if (m) ok(m[0]); }));
const port = new URL(wsUrl).port;
const page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((ok) => ws.addEventListener('open', ok));
let id = 0; const tunggu = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); tunggu.get(m.id)?.(m); });
const cdp = (method, params = {}) => new Promise((ok) => { const i = ++id; tunggu.set(i, ok); ws.send(JSON.stringify({ id: i, method, params })); });
const js = async (expr) => (await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true })).result.result.value;
const jeda = (ms) => new Promise((r) => setTimeout(r, ms));
const sampai = async (expr) => { for (let i = 0; i < 50; i++) { if (await js(`return !!(${expr})`)) return; await jeda(100); } throw new Error('timeout: ' + expr); };

try {
  await cdp('Page.navigate', { url: URL_APP });
  await sampai(`localStorage.getItem('mighty:v1')`); // app.js sudah jalan (hosting bisa lambat)
  // 1. Hasil awal dari data contoh
  assert.equal(await js(`return document.querySelector('#alat .angka .nilai').textContent`), '62,5');
  // 2. Hitung dengan repetisi kosong -> galat di set 2, fokus pindah ke isian itu
  await js(`const r=document.querySelectorAll('#alat [data-set]')[1].querySelectorAll('input')[1]; r.value=''; document.querySelector('#form-hitung button[type=submit]').click();`);
  await sampai(`document.querySelector('#alat [aria-invalid="true"]')`);
  assert.match(await js(`return document.querySelector('#alat .galat-set').textContent`), /Isi repetisi set 2/);
  assert.equal(await js(`return document.activeElement.name`), 'set[1][rep]');
  // 3. Hapus set 2, hitung -> naik ke 62,5 dan tersimpan di localStorage
  await js(`document.querySelectorAll('#alat [data-aksi="hapus-set"]')[1].click();`);
  assert.equal(await js(`return document.querySelectorAll('#alat [data-set]').length`), 2);
  await js(`document.querySelector('#form-hitung button[type=submit]').click();`);
  await sampai(`document.querySelector('#alat .angka .nilai')`);
  assert.equal(await js(`return document.querySelector('#alat .angka .nilai').textContent`), '62,5');
  const simpanan = await js(`return JSON.parse(localStorage.getItem('mighty:v1'))`);
  assert.equal(simpanan.latihan[0].riwayat.at(-1).set.length, 2);
  // 4. Pindah ke Deadlift -> aturan turun, diagram ikut menyala di jalur turun
  await js(`document.querySelector('a[data-latihan="deadlift"]').click();`);
  await sampai(`document.querySelector('#alat h3')?.textContent==='Deadlift'`);
  await sampai(`document.querySelector('#alat .angka .nilai').textContent==='97,5'`); // angka bergulir dulu
  assert.equal(await js(`return document.querySelector('.diagram').dataset.aksiAktif`), 'turun');
  // 5. Tambah set lalu muat ulang -> latihan aktif & riwayat bertahan
  await js(`document.querySelector('#alat [data-aksi="tambah-set"]').click();`);
  assert.equal(await js(`return document.querySelectorAll('#alat [data-set]').length`), 3);
  await cdp('Page.reload'); await jeda(1500);
  await sampai(`document.querySelector('#alat h3')?.textContent==='Deadlift'`);
  // 6. Tambah latihan baru -> kondisi kosong
  await js(`document.querySelector('[data-aksi="tambah-latihan"]').click(); const f=document.getElementById('form-latihan'); f.nama.value='Front Squat'; f.kelompok.value='bawah'; f.querySelector('[value=simpan]').click();`);
  await sampai(`document.querySelector('#alat h3')?.textContent==='Front Squat'`);
  assert.equal(await js(`return document.querySelector('#hasil h4').textContent`), 'Belum ada saran');
  // 7. Riwayat: pilih Bench (6 sesi contoh + hari ini), hapus sesi terbaru -> 6 sesi, tersimpan
  await js(`document.querySelector('#riwayat-isi a[data-latihan="bench"]').click();`);
  await sampai(`document.querySelector('#riwayat-isi h3')?.textContent==='Bench Press'`);
  assert.equal(await js(`return document.querySelectorAll('.tabel-riwayat tbody tr').length`), 7);
  await js(`window.confirm=()=>true; document.querySelector('.tabel-riwayat [data-aksi="hapus-sesi"]').click();`);
  await sampai(`document.querySelectorAll('.tabel-riwayat tbody tr').length===6`);
  assert.equal(await js(`return JSON.parse(localStorage.getItem('mighty:v1')).latihan[0].riwayat.length`), 6);
  // 8. Kalkulator piring: 19,75 kg ditolak, tombol cepat 100 kg -> 40 kg per sisi (25 + 15)
  await js(`document.querySelector('#form-piring input[name=total]').value='19.75'; document.querySelector('#form-piring .tombol.utama').click();`);
  await sampai(`document.querySelector('#galat-piring')`);
  await js(`document.querySelector('#form-piring .contoh-cepat button[value="100"]').click();`);
  await sampai(`document.querySelector('#kalkulator .angka .nilai')?.textContent==='40'`);
  assert.match(await js(`return document.querySelector('#kalkulator .barbel').getAttribute('aria-label')`), /25 kg, 15 kg/);
  // 9. Ponsel 390: tanpa geser horizontal, menu terbuka lalu tertutup saat tautan dipilih
  await cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true }); await jeda(400);
  assert.equal(await js(`return document.documentElement.scrollWidth`), 390);
  await js(`document.querySelector('.tombol-menu').click();`);
  assert.equal(await js(`return getComputedStyle(document.getElementById('menu')).display`), 'flex');
  await js(`document.querySelector('#menu a').click();`);
  assert.equal(await js(`return document.body.classList.contains('menu-buka')`), false);
  console.log('OK: semua uji interaksi lulus');
} finally {
  ws.close(); proc.kill();
  await jeda(300);
  try { rmSync(profil, { recursive: true, force: true }); } catch { /* Chrome masih menutup */ }
}

// Uji Analisis Nilai Batas (BVA) aturan "beban per set 0,5 sampai 500 kg" lewat antarmuka, di Chrome headless.
// Tiap kasus: data contoh dimuat ulang, latihan Bench Press (6-8 rep), set 1 = <nilai uji> × 8, set 2 dan 3 = 60 × 8.
// Jalankan: node tests/bva-beban.mjs [url] [folder-bukti]     contoh: node tests/bva-beban.mjs https://mighty.infinityfreeapp.com/ docs/uts/sebelum
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const URL_APP = process.argv[2] || 'http://127.0.0.1:8000/';
const BUKTI = process.argv[3] || 'docs/uts/bukti';
const PESAN = 'Isi beban set 1 antara 0,5 dan 500 kg.';
// Hasil yang diharapkan ditulis sebelum uji: diterima -> saran naik (semua set 8 rep = batas atas, tubuh atas +2,5 kg dari beban terbesar).
const KASUS = [
  { id: 'B1', nilai: 0.25, harap: { diterima: false } },
  { id: 'B2', nilai: 0.5, harap: { diterima: true, beban: '62,5' } },
  { id: 'B3', nilai: 0.75, harap: { diterima: true, beban: '62,5' } },
  { id: 'B4', nilai: 499.75, harap: { diterima: true, beban: '499,75' } }, // sejak UAS: saran tidak melewati 500 kg
  { id: 'B5', nilai: 500, harap: { diterima: true, beban: '500' } },
  { id: 'B6', nilai: 500.25, harap: { diterima: false } },
];

const chrome = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find((p) => p && existsSync(p));
const profil = mkdtempSync(join(tmpdir(), 'mighty-bva-'));
const proc = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profil}`, '--no-first-run', '--window-size=1440,900', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const wsUrl = await new Promise((ok) => proc.stderr.on('data', (d) => { const m = String(d).match(/ws:\/\/\S+/); if (m) ok(m[0]); }));
const page = (await (await fetch(`http://127.0.0.1:${new URL(wsUrl).port}/json/list`)).json()).find((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((ok) => ws.addEventListener('open', ok));
let id = 0; const tunggu = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); tunggu.get(m.id)?.(m); });
const cdp = (method, params = {}) => new Promise((ok) => { const i = ++id; tunggu.set(i, ok); ws.send(JSON.stringify({ id: i, method, params })); });
const js = async (expr) => (await cdp('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true })).result.result.value;
const jeda = (ms) => new Promise((r) => setTimeout(r, ms));
const sampai = async (expr) => { for (let i = 0; i < 80; i++) { if (await js(`return !!(${expr})`)) return; await jeda(100); } throw new Error('timeout: ' + expr); };

mkdirSync(BUKTI, { recursive: true });
const hasil = [];
let gagal = 0;
try {
  await cdp('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] }); // angka langsung final
  for (const k of KASUS) {
    await cdp('Page.navigate', { url: URL_APP + '?latihan=bench#coba' });
    await sampai(`localStorage.getItem('mighty:v1')`);
    await js(`localStorage.clear(); location.reload();`);
    await jeda(500);
    await sampai(`localStorage.getItem('mighty:v1') && document.querySelector('#alat h3')?.textContent==='Bench Press'`);
    // Isi set lewat isian antarmuka, lalu tekan tombol Hitung beban berikutnya.
    const isian = await js(`
      const baris=[...document.querySelectorAll('#alat [data-set]')];
      const isi=(el,v)=>{el.value=v; el.dispatchEvent(new Event('input',{bubbles:true}));};
      baris.forEach((b,i)=>{const [kg,rep]=b.querySelectorAll('input'); isi(kg, i===0 ? '${k.nilai}' : '60'); isi(rep,'8');});
      document.getElementById('alat').scrollIntoView({block:'center'});
      document.querySelector('#form-hitung button[type=submit]').click();
      return baris.map(b=>[...b.querySelectorAll('input')].map(i=>i.value).join(' × '));`);
    await sampai(`!document.querySelector('#form-hitung button[type=submit]').disabled`);
    const aktual = await js(`
      const g=document.querySelector('#alat .galat-set');
      const n=document.querySelector('#hasil .angka .nilai');
      return { diterima: !g, pesan: g ? g.textContent.trim() : null, beban: n ? n.textContent : null,
               alasan: document.querySelector('#hasil .alasan')?.textContent.trim() ?? null };`);
    const lulus = aktual.diterima === k.harap.diterima && (k.harap.diterima ? aktual.beban === k.harap.beban : aktual.pesan === PESAN);
    if (!lulus) gagal++;
    const r = await js(`const r=document.getElementById('alat').getBoundingClientRect(); return {x:r.x+scrollX,y:r.y+scrollY,w:r.width,h:r.height};`);
    const shot = await cdp('Page.captureScreenshot', { format: 'png', clip: { x: r.x, y: r.y, width: r.w, height: r.h, scale: 1 } });
    const berkas = join(BUKTI, `${k.id}.png`);
    writeFileSync(berkas, Buffer.from(shot.result.data, 'base64'));
    hasil.push({ ...k, isian, aktual, lulus, bukti: berkas, waktu: new Date().toISOString() });
    console.log(`${k.id} beban ${k.nilai}: ${aktual.diterima ? 'diterima, saran ' + aktual.beban + ' kg' : 'ditolak: ' + aktual.pesan} -> ${lulus ? 'LULUS' : 'GAGAL'}`);
  }
  writeFileSync(join(BUKTI, 'hasil.json'), JSON.stringify({ url: URL_APP, hasil }, null, 1));
  console.log(gagal ? `${gagal} kasus GAGAL` : 'OK: semua kasus BVA lulus');
} finally {
  ws.close(); proc.kill();
  await jeda(300);
  try { rmSync(profil, { recursive: true, force: true }); } catch { /* Chrome masih menutup */ }
}
process.exitCode = gagal ? 1 : 0;

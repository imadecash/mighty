// Uji jalur hitung_sesi_berikutnya() lewat antarmuka di Chrome headless, dengan tangkapan layar tiap jalur.
// Masukan sama dengan tests/jalur_hitung.php (yang merekam cabang yang dilewati di kode).
// Jalankan: node tests/jalur-ui.mjs [url] [folder-bukti]
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const URL_APP = process.argv[2] || 'http://127.0.0.1:8000/';
const BUKTI = process.argv[3] || 'docs/uas/bukti';
// harap: [aksi, beban tampil, target repetisi]
const KASUS = [
  { id: 'P1', latihan: 'squat', set: [[90, 8], [90, 8], [90, 8]], harap: ['naik', '95', 6] },
  { id: 'P2', latihan: 'bench', set: [[60, 8], [60, 8], [60, 8]], harap: ['naik', '62,5', 6] },
  { id: 'P3', latihan: 'bench', set: [[60, 8], [60, 8], [60, 7]], harap: ['tetap', '60', 8] },
  { id: 'P4', latihan: 'baru', set: [[40, 8], [40, 8], [40, 5]], harap: ['tetap', '40', 6] },
  { id: 'P5', latihan: 'bench', set: [[60, 8], [60, 8], [60, 5]], harap: ['tetap', '60', 6] },
  { id: 'P6', latihan: 'deadlift', set: [[110, 4], [110, 3]], harap: ['turun', '97,5', 4] },
  { id: 'P7', latihan: 'bench', set: [[500, 8], [500, 8], [500, 8]], harap: ['tetap', '500', 8] },
];

const chrome = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find((p) => p && existsSync(p));
const profil = mkdtempSync(join(tmpdir(), 'mighty-jalur-'));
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
  await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  for (const k of KASUS) {
    await cdp('Page.navigate', { url: URL_APP + '#coba' });
    await sampai(`localStorage.getItem('mighty:v1')`);
    await js(`localStorage.clear(); location.reload();`);
    await jeda(500);
    await sampai(`localStorage.getItem('mighty:v1') && document.querySelector('#alat h3')`);
    if (k.latihan === 'baru') { // latihan tanpa riwayat lewat dialog Tambah latihan
      await js(`document.querySelector('[data-aksi="tambah-latihan"]').click(); const f=document.getElementById('form-latihan');
        f.nama.value='Front Squat'; f.kelompok.value='bawah'; f.rep_min.value='6'; f.rep_maks.value='8'; f.querySelector('[value=simpan]').click();`);
      await sampai(`document.querySelector('#alat h3')?.textContent==='Front Squat'`);
    } else {
      const nama = { bench: 'Bench Press', squat: 'Squat', deadlift: 'Deadlift' }[k.latihan];
      // Klik hanya bila belum aktif: klik ulang memuat ulang alat dan bisa menimpa isian.
      if (await js(`return document.querySelector('#alat h3').textContent`) !== nama) {
        await js(`document.querySelector('#alat a[data-latihan="${k.latihan}"]').click();`);
        await sampai(`document.querySelector('#alat h3')?.textContent==='${nama}' && !document.querySelector('#form-hitung button[type=submit]').disabled`);
      }
    }
    await js(`
      const baris=[...document.querySelectorAll('#alat [data-set]')]; const set=${JSON.stringify(k.set)};
      if (baris.length!==set.length) throw new Error('jumlah baris '+baris.length);
      const isi=(el,v)=>{el.value=v; el.dispatchEvent(new Event('input',{bubbles:true}));};
      baris.forEach((b,i)=>{const [kg,rep]=b.querySelectorAll('input'); isi(kg,String(set[i][0])); isi(rep,String(set[i][1]));});
      document.getElementById('alat').scrollIntoView({block:'center'});
      document.querySelector('#form-hitung button[type=submit]').click();`);
    await sampai(`!document.querySelector('#form-hitung button[type=submit]').disabled && document.querySelector('#hasil .tren')`);
    const a = await js(`const t=document.querySelector('#hasil .tren');
      return { aksi: (t.className.match(/tren-(\\w+)/)||[])[1], beban: document.querySelector('#hasil .angka .nilai').textContent,
               target: +((t.textContent.match(/dari (\\d+) repetisi/)||[])[1]), tren: t.textContent.replace(/\\s+/g,' ').trim(),
               alasan: document.querySelector('#hasil .alasan')?.textContent.trim() };`);
    const lulus = a.aksi === k.harap[0] && a.beban === k.harap[1] && a.target === k.harap[2];
    if (!lulus) gagal++;
    const r = await js(`const r=document.getElementById('alat').getBoundingClientRect(); return {x:r.x+scrollX,y:r.y+scrollY,w:r.width,h:r.height};`);
    const shot = await cdp('Page.captureScreenshot', { format: 'png', clip: { x: r.x, y: r.y, width: r.w, height: r.h, scale: 1 } });
    writeFileSync(join(BUKTI, `${k.id}.png`), Buffer.from(shot.result.data, 'base64'));
    hasil.push({ ...k, aktual: a, lulus, bukti: `${k.id}.png`, waktu: new Date().toISOString() });
    console.log(`${k.id}: ${a.aksi} ${a.beban} kg, target ${a.target} -> ${lulus ? 'LULUS' : 'GAGAL (diharapkan ' + k.harap.join(' ') + ')'}`);
  }
  writeFileSync(join(BUKTI, 'hasil-ui.json'), JSON.stringify({ url: URL_APP, hasil }, null, 1));
  console.log(gagal ? `${gagal} jalur GAGAL` : 'OK: semua jalur lulus');
} finally {
  ws.close(); proc.kill();
  await jeda(300);
  try { rmSync(profil, { recursive: true, force: true }); } catch { /* Chrome masih menutup */ }
}
process.exitCode = gagal ? 1 : 0;

// Mighty: data latihan disimpan di localStorage, perhitungan & HTML dari hitung.php.
(() => {
  const KUNCI = 'mighty:v1';
  const alat = document.getElementById('alat');
  const umum = document.getElementById('pengumuman');
  const contoh = JSON.parse(document.getElementById('data-contoh').textContent);
  const salin = (o) => JSON.parse(JSON.stringify(o));
  const hariIni = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
  const gerakHalus = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 });

  const baca = () => {
    try {
      const s = JSON.parse(localStorage.getItem(KUNCI));
      if (s && Array.isArray(s.latihan) && s.latihan.length) return s;
    } catch { /* storage diblokir atau rusak: pakai data contoh */ }
    return null;
  };
  let state = baca();
  const adaSimpanan = !!state;
  state ||= { aktif: 'bench', latihan: salin(contoh) };
  const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(state)); } catch { /* mode privat */ } };
  const aktif = () => state.latihan.find((l) => l.id === state.aktif) || state.latihan[0];

  const ambilSet = () => [...alat.querySelectorAll('[data-set]')].map((r) => {
    const [b, p] = r.querySelectorAll('input');
    return { beban: b.value === '' ? '' : Number(b.value), rep: p.value === '' ? '' : Number(p.value) };
  });

  function simpanSesi(set, hasil) {
    const l = aktif(), t = hariIni();
    l.riwayat = l.riwayat.filter((s) => s.tanggal !== t).concat({ tanggal: t, set: set.map((s) => ({ beban: +s.beban, rep: +s.rep })) }).slice(-60);
    delete l.hari_ini;
    l.saran_terakhir = { beban: hasil.beban, rep_target: hasil.rep_target, tanggal: t };
    simpan();
  }

  async function kirim(aksi, set) {
    const tombol = alat.querySelector('button[type=submit]');
    const teks = tombol?.textContent;
    if (tombol) { tombol.disabled = true; tombol.textContent = aksi === 'hitung' ? 'Menghitung…' : 'Memuat…'; }
    try {
      const r = await fetch('hitung.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ aksi, aktif: state.aktif, latihan: state.latihan, set, hari_ini: hariIni() }),
      });
      const j = await r.json();
      if (!j.html) throw new Error('tanpa html');
      alat.innerHTML = j.html;
      if (j.hasil) document.querySelector('.diagram')?.setAttribute('data-aksi-aktif', j.hasil.aksi);
      if (aksi !== 'hitung') return;
      if (j.galat) {
        alat.querySelector('[aria-invalid="true"]')?.focus();
        umum.textContent = 'Belum bisa dihitung. Periksa isian yang ditandai.';
        return;
      }
      simpanSesi(set, j.hasil);
      umum.textContent = `Sesi berikutnya ${fmt.format(j.hasil.beban)} kilogram, mulai dari ${j.hasil.rep_target} repetisi.`;
      const h = document.getElementById('hasil');
      if (h && h.getBoundingClientRect().top > innerHeight) h.scrollIntoView({ behavior: gerakHalus() ? 'smooth' : 'auto', block: 'start' });
    } catch {
      if (tombol) { tombol.disabled = false; tombol.textContent = teks; }
      const h = document.getElementById('hasil');
      if (h) h.innerHTML = '<p class="label">Sesi berikutnya</p><h4>Tidak tersambung</h4><p>Server tidak menjawab. Periksa koneksi internet, lalu tekan Hitung beban berikutnya lagi.</p>';
      umum.textContent = 'Tidak tersambung ke server.';
    }
  }

  function nomoriUlang() {
    alat.querySelectorAll('[data-set]').forEach((r, i) => {
      r.querySelector('.no-set').textContent = i + 1;
      const [b, p] = r.querySelectorAll('input');
      b.name = `set[${i}][beban]`; p.name = `set[${i}][rep]`;
      const [lb, lp] = r.querySelectorAll('.sr');
      lb.textContent = `Beban set ${i + 1}`; lp.textContent = `Repetisi set ${i + 1}`;
      r.querySelector('.hapus-set').setAttribute('aria-label', `Hapus set ${i + 1}`);
    });
  }

  document.addEventListener('submit', (e) => {
    if (e.target.id === 'form-hitung') { e.preventDefault(); kirim('hitung', ambilSet()); }
    if (e.target.id === 'form-latihan' && e.submitter?.value === 'simpan') {
      const f = e.target.elements, g = document.getElementById('galat-dialog');
      if (+f.rep_min.value > +f.rep_maks.value) {
        e.preventDefault();
        g.hidden = false; g.textContent = 'Repetisi minimal tidak boleh lebih besar dari repetisi maksimal.';
        f.rep_min.focus();
      }
    }
  });

  document.addEventListener('click', (e) => {
    const latihan = e.target.closest('a[data-latihan]');
    if (latihan) {
      e.preventDefault();
      state.aktif = latihan.dataset.latihan; simpan();
      history.replaceState(null, '', `?latihan=${encodeURIComponent(state.aktif)}#coba`);
      kirim('tampil');
      return;
    }
    const tombol = e.target.closest('[data-aksi]');
    if (!tombol) return;
    const rows = [...alat.querySelectorAll('[data-set]')];
    switch (tombol.dataset.aksi) {
      case 'tambah-set': {
        if (rows.length >= 20) return;
        const baru = rows.at(-1).cloneNode(true);
        baru.querySelectorAll('.galat').forEach((g) => g.remove());
        baru.querySelectorAll('.isian').forEach((l) => l.classList.remove('salah'));
        const [b, p] = baru.querySelectorAll('input');
        [b, p].forEach((i) => { i.removeAttribute('aria-invalid'); i.removeAttribute('aria-describedby'); });
        p.value = '';
        baru.querySelector('.sesi-lalu').textContent = 'Set tambahan';
        rows.at(-1).after(baru);
        nomoriUlang();
        b.focus();
        break;
      }
      case 'hapus-set': {
        if (rows.length <= 1) return;
        const r = tombol.closest('[data-set]'), i = rows.indexOf(r);
        r.remove(); nomoriUlang();
        (rows[i + 1] || rows[i - 1]).querySelector('input').focus();
        break;
      }
      case 'atur-ulang':
        if (!confirm('Hapus semua catatanmu di browser ini dan kembali ke data contoh?')) return;
        state = { aktif: 'bench', latihan: salin(contoh) }; simpan();
        document.querySelector('.diagram')?.setAttribute('data-aksi-aktif', 'naik');
        kirim('tampil');
        break;
      case 'tambah-latihan':
        document.getElementById('form-latihan').reset();
        document.getElementById('galat-dialog').hidden = true;
        document.getElementById('dialog-latihan').showModal();
        break;
    }
  });

  document.getElementById('dialog-latihan').addEventListener('close', (e) => {
    if (e.target.returnValue !== 'simpan') return;
    const f = document.getElementById('form-latihan').elements;
    const dasar = f.nama.value.trim().toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30) || 'latihan';
    let id = dasar, n = 2;
    while (state.latihan.some((l) => l.id === id)) id = `${dasar}-${n++}`;
    state.latihan.push({ id, nama: f.nama.value.trim(), kelompok: f.kelompok.value, rep_min: +f.rep_min.value, rep_maks: +f.rep_maks.value, riwayat: [] });
    state.aktif = id; simpan();
    kirim('tampil');
  });

  const menu = document.querySelector('.tombol-menu');
  menu?.addEventListener('click', () => {
    const buka = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(buka));
    menu.setAttribute('aria-label', buka ? 'Tutup menu' : 'Buka menu');
    document.body.classList.toggle('menu-buka', buka);
  });
  document.getElementById('menu')?.addEventListener('click', (e) => { if (e.target.closest('a') && document.body.classList.contains('menu-buka')) menu.click(); });

  if (adaSimpanan) kirim('tampil'); else simpan();
})();

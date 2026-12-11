const S = await figma.getNodeByIdAsync('3:1061');
const rgb = h => ({ r: parseInt(h.slice(1,3),16)/255, g: parseInt(h.slice(3,5),16)/255, b: parseInt(h.slice(5,7),16)/255 });
const solid = h => [{ type: 'SOLID', color: rgb(h) }];
const setT = async (t, s, color) => { await figma.loadFontAsync(t.fontName); t.characters = s; if (color) t.fills = solid(color); };
const inputs = row => row.children.filter(c => c.type === 'FRAME' && c.children.length === 2 && c.children.every(x => x.type === 'TEXT'));
const out = {};
for (const [i, name] of [[1, 'Mighty / 2 Coba aplikasi / Kosong'], [2, 'Mighty / 2 Coba aplikasi / Error']]) {
  let c = figma.currentPage.children.find(n => n.name === name); if (c) c.remove();
  c = S.clone(); c.name = name; c.x = S.x + i * 1560; c.y = S.y;
  const hasil = c.findOne(x => x.name === 'Hasil'); hasil.children.forEach(k => k.remove());
  const tabel = c.findOne(x => x.name === 'Tabel set');
  const rows = tabel.children.filter(r => r.name.startsWith('Set '));
  if (i === 1) {
    const daftar = c.findOne(x => x.name === 'Daftar latihan');
    const aktif = daftar.findOne(x => x.name === 'Item aktif');
    const baru = aktif.clone(); daftar.insertChild(daftar.children.indexOf(daftar.findOne(x => x.name === 'Tambah latihan')), baru); baru.layoutSizingHorizontal = 'FILL';
    const bt = baru.findAll(x => x.type === 'TEXT'); await setT(bt[0], 'Front Squat'); await setT(bt[1], 'Baru');
    aktif.name = 'Item'; aktif.fills = []; aktif.effects = []; aktif.findOne(x => x.type === 'FRAME').remove();
    const at = aktif.findAll(x => x.type === 'TEXT')[0]; await figma.loadFontAsync({ family: 'Red Hat Text', style: 'Regular' }); at.fontName = { family: 'Red Hat Text', style: 'Regular' };
    const cat = c.findOne(x => x.name === 'Catatan');
    const ct = cat.findAll(x => x.type === 'TEXT');
    await setT(ct.find(t => t.characters === 'Bench Press'), 'Front Squat');
    await setT(ct.find(t => t.characters.startsWith('Target')), 'Target 3 set, 6 sampai 8 repetisi. Belum ada riwayat, jadi mulai dari beban yang bisa kamu angkat 8 kali dengan teknik rapi.');
    for (const r of rows) {
      const [kg, rep] = inputs(r);
      await setT(kg.children[0], '40', '#9AA1A8'); await setT(rep.children[0], '8', '#9AA1A8');
      await setT(r.findAll(x => x.type === 'TEXT').find(t => t.characters.startsWith('Sesi lalu')), 'Belum ada riwayat');
    }
    const k1 = inputs(rows[0])[0]; k1.strokes = solid('#0A7F57'); k1.strokeWeight = 2;
  } else {
    const rep2 = inputs(rows[1])[1]; rep2.strokes = solid('#B3261E'); rep2.strokeWeight = 2; rep2.children[0].visible = false;
  }
  out[name] = { id: c.id, hasil: hasil.id, tabel: tabel.id };
}
return out;

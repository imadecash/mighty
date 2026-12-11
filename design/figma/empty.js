const F = await figma.getNodeByIdAsync('2:188');
const V = async n => await $var(n);
const paint = async n => [figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}}, 'color', await V(n))];
const setT = async (t, s, color) => { await figma.loadFontAsync(t.fontName); t.characters = s; if (color) t.fills = await paint(color); };
const txt = (root, s) => root.findOne(x => x.type === 'TEXT' && x.characters === s);
// sidebar: Bench Press inactive, add active "Front Squat  Baru"
const daftar = F.findOne(x => x.name === 'Daftar latihan');
const aktif = daftar.findOne(x => x.name === 'Item aktif');
const baru = aktif.clone();
const tambah = daftar.findOne(x => x.name === 'Tambah latihan');
daftar.insertChild(daftar.children.indexOf(tambah), baru);
baru.layoutSizingHorizontal = 'FILL';
await setT(baru.children.find(c => c.type==='TEXT' && c.characters==='Bench Press'), 'Front Squat');
await setT(baru.children.find(c => c.type==='TEXT' && c.characters==='60 kg'), 'Baru');
aktif.name = 'Item'; aktif.fills = []; aktif.findOne(x => x.name === 'Penanda aktif').remove();
const bp = aktif.findOne(x => x.type==='TEXT' && x.characters==='Bench Press');
await figma.loadFontAsync({family:'Archivo', style:'Regular'}); bp.fontName = {family:'Archivo', style:'Regular'};
// title + description
const cat = F.findOne(x => x.name === 'Catatan hari ini');
await setT(txt(cat, 'Bench Press'), 'Front Squat');
const desc = cat.findOne(x => x.type==='TEXT' && x.characters.startsWith('Target 3 set'));
await setT(desc, 'Target 3 set, 6 sampai 8 repetisi. Belum ada riwayat, jadi mulai dengan beban yang bisa kamu angkat 8 kali dengan teknik rapi.');
// table: placeholders, no history
const tabel = F.findOne(x => x.name === 'Tabel set');
for (const row of tabel.children.filter(r => r.name.startsWith('Set '))) {
  for (const inp of row.findAll(x => x.name === 'Input beban' || x.name === 'Input repetisi')) {
    const t = inp.findOne(x => x.type === 'TEXT');
    await setT(t, inp.name === 'Input beban' ? '40' : '8', 'warna/batang');
    inp.strokes = await paint('warna/garis'); inp.strokeWeight = 1;
  }
  const last = row.findOne(x => x.type==='TEXT' && x.characters.startsWith('60 kg ×'));
  await setT(last, 'Belum ada');
}
// focus ring on set 1 weight
const s1 = tabel.findOne(x => x.name === 'Set 1').findOne(x => x.name === 'Input beban');
s1.strokes = await paint('warna/besi'); s1.strokeWeight = 2;
// rules: none active
const rules = cat.findOne(x => x.name === 'Cara menghitung');
const ra = rules.findOne(x => x.name === 'Aturan aktif');
ra.name = 'Aturan'; ra.fills = [];
const chk = ra.children[0]; const sp = figma.createFrame(); sp.resize(18,18); sp.fills = []; ra.insertChild(0, sp); chk.remove();
await setT(ra.findOne(x => x.type==='TEXT'), ra.findOne(x => x.type==='TEXT').characters, 'warna/karet');
// result sheet: clear for new content
const hasil = F.findOne(x => x.name === 'Lembar hasil');
hasil.children.forEach(c => c.remove());
return { hasil: hasil.id };

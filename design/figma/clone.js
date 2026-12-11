const col = (await figma.variables.getLocalVariableCollectionsAsync()).find(c => c.name === 'Naik Berapa');
const all = await figma.variables.getLocalVariablesAsync('COLOR');
let g = all.find(v => v.name === 'warna/galat');
if (!g) { g = figma.variables.createVariable('warna/galat', col, 'COLOR'); g.setValueForMode(col.modes[0].modeId, {r:0xA8/255,g:0x1F/255,b:0x24/255,a:1}); }
const src = await figma.getNodeByIdAsync('2:15');
const out = {};
for (const [i, name] of [[1, 'Desktop / Kosong'], [2, 'Desktop / Error']]) {
  let c = figma.currentPage.children.find(n => n.name === name);
  if (!c) { c = src.clone(); c.name = name; c.x = src.x + i * (src.width + 120); c.y = src.y; }
  const f = n => c.findOne(x => x.name === n).id;
  out[name] = { id: c.id, hasil: f('Lembar hasil'), tabel: f('Tabel set'), daftar: f('Daftar latihan'), catatan: f('Catatan hari ini') };
}
return out;

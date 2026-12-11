const tabel = await figma.getNodeByIdAsync('2:400');
const msg = tabel.findOne(x => x.name === 'Pesan error set 2');
const s2 = tabel.findOne(x => x.name === 'Set 2');
tabel.insertChild(tabel.children.indexOf(s2) + 1, msg);
// fix Inter fallbacks in all three frames
await figma.loadFontAsync({family:'Archivo', style:'SemiBold'}); await figma.loadFontAsync({family:'Archivo Narrow', style:'SemiBold'});
let n = 0;
for (const id of ['2:15','2:188','2:359']) {
  const f = await figma.getNodeByIdAsync(id);
  for (const t of f.findAllWithCriteria({types:['TEXT']})) if (t.fontName.family === 'Inter') { t.fontName = {family: t.fontSize >= 40 ? 'Archivo Narrow' : 'Archivo', style: 'SemiBold'}; n++; }
}
return { fixedFonts: n };

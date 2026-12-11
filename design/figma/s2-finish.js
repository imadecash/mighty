const tabel = await figma.getNodeByIdAsync('3:1485');
const msg = tabel.findOne(x => x.name === 'Pesan error set 2');
tabel.insertChild(tabel.children.indexOf(tabel.findOne(x => x.name === 'Set 2')) + 1, msg);
let n = 0;
for (const id of ['3:1290', '3:1446']) for (const t of (await figma.getNodeByIdAsync(id)).findAllWithCriteria({ types: ['TEXT'] })) if (t.fontName.family === 'Inter') {
  const fam = t.fontSize >= 22 ? 'Red Hat Display' : 'Red Hat Text'; await figma.loadFontAsync({ family: fam, style: 'SemiBold' }); t.fontName = { family: fam, style: 'SemiBold' }; n++;
}
return { interFixed: n };

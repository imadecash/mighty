await figma.loadAllPagesAsync();
const p = figma.root.children.find(p => p.name === 'Mobile'); await figma.setCurrentPageAsync(p);
const order = ['4:77', '4:129', '4:3', '4:48'];
let x = 0;
for (const id of order) { const f = await figma.getNodeByIdAsync(id); f.x = x; f.y = 0; x += 390 + 80; f.clipsContent = true; }
// blur glows
for (const id of order) for (const e of (await figma.getNodeByIdAsync(id)).findAll(n => n.type === 'ELLIPSE' && /Cahaya|Halo/.test(n.name)))
  e.effects = [{ type: 'LAYER_BLUR', radius: e.name === 'Halo' ? 160 : 110, visible: true }];
let n = 0;
for (const id of order) for (const t of (await figma.getNodeByIdAsync(id)).findAllWithCriteria({ types: ['TEXT'] })) if (t.fontName.family === 'Inter') {
  const fam = t.fontSize >= 22 ? 'Red Hat Display' : 'Red Hat Text'; await figma.loadFontAsync({ family: fam, style: 'SemiBold' }); t.fontName = { family: fam, style: 'SemiBold' }; n++;
}
const sizes = {}; for (const id of order) { const f = await figma.getNodeByIdAsync(id); sizes[f.name] = [f.width, Math.round(f.height)]; }
return { interFixed: n, sizes };

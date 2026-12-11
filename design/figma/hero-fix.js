const out = {};
for (const id of ['2:566', '2:663']) {
  const F = await figma.getNodeByIdAsync(id);
  for (const e of F.findAll(x => x.type === 'ELLIPSE' && x.name.startsWith('Cahaya'))) e.effects = [{ type: 'LAYER_BLUR', radius: 150, visible: true }];
  let n = 0;
  for (const t of F.findAllWithCriteria({ types: ['TEXT'] })) if (t.fontName.family === 'Inter') {
    const fam = t.fontSize >= 22 ? 'Red Hat Display' : 'Red Hat Text';
    await figma.loadFontAsync({ family: fam, style: 'SemiBold' }); t.fontName = { family: fam, style: 'SemiBold' }; n++;
  }
  out[id] = { interFixed: n, ls: F.findOne(x => x.name === 'H1').letterSpacing };
}
return out;

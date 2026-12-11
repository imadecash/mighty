await figma.loadAllPagesAsync();
const page = figma.currentPage;
const hero = await figma.getNodeByIdAsync('3:863');
hero.name = 'Mighty / 1 Hero';
let arsip = figma.root.children.find(p => p.name === 'Arsip eksplorasi');
if (!arsip) arsip = figma.createPage(), arsip.name = 'Arsip eksplorasi';
let ax = 0;
for (const id of ['2:566', '2:663', '3:764', '3:962']) { const n = await figma.getNodeByIdAsync(id); if (n) { arsip.appendChild(n); n.x = ax; n.y = 0; ax += 1560; } }
hero.x = 0; hero.y = 0;
const secs = ['3:1061', '3:1213', '3:1262'];
let y = 900;
for (const id of secs) { const s = await figma.getNodeByIdAsync(id); s.x = 0; s.y = y; y += s.height; }
// halo blur, Inter fallback fix
const halo = (await figma.getNodeByIdAsync('3:1262')).findOne(x => x.name === 'Halo');
halo.effects = [{ type: 'LAYER_BLUR', radius: 200, visible: true }];
let n = 0;
for (const id of ['3:863', ...secs]) {
  const F = await figma.getNodeByIdAsync(id);
  for (const t of F.findAllWithCriteria({ types: ['TEXT'] })) if (t.fontName.family === 'Inter') {
    const fam = t.fontSize >= 22 ? 'Red Hat Display' : 'Red Hat Text';
    await figma.loadFontAsync({ family: fam, style: 'SemiBold' }); t.fontName = { family: fam, style: 'SemiBold' }; n++;
  }
}
return { interFixed: n, pageFrames: page.children.map(c => c.name) };

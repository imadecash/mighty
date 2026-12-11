const TB = [[0, 1, 0], [-1, 0, 1]];
const out = [];
for (const id of ['2:566', '2:663']) {
  const F = await figma.getNodeByIdAsync(id);
  const b = F.findOne(x => x.name === 'Bingkai menyala');
  let latar = b.findOne(x => x.name === 'Latar');
  if (!latar) {
    latar = figma.createFrame(); latar.name = 'Latar'; b.insertChild(0, latar);
    latar.layoutPositioning = 'ABSOLUTE'; latar.x = 0; latar.y = 0; latar.resize(b.width, b.height); latar.clipsContent = true;
  }
  if (b.fills.length) latar.fills = b.fills.map(f => f.type === 'GRADIENT_LINEAR' ? { ...f, gradientTransform: TB } : f);
  for (const e of b.children.filter(x => x.type === 'ELLIPSE')) latar.appendChild(e);
  latar.effects = [{ type: 'NOISE', visible: true, noiseType: 'MONOTONE', noiseSize: 1.2, color: { r: 0.1, g: 0.05, b: 0, a: 0.35 }, density: 0.3 }];
  b.fills = []; b.effects = [];
  const p = b.findOne(x => x.name === 'Pudar');
  p.y = 230; p.resize(p.width, b.height - 230);
  p.fills = p.fills.map(f => ({ ...f, gradientTransform: TB }));
  out.push({ id, latarKids: latar.children.length, latarFills: latar.fills.length });
}
return out;

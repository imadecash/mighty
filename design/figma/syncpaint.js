const col = (await figma.variables.getLocalVariableCollectionsAsync()).find(c => c.name === 'Naik Berapa');
const mode = col.modes[0].modeId; let n = 0;
const fix = async paints => {
  let changed = false;
  const out = [];
  for (const p of paints) {
    const id = p.boundVariables?.color?.id;
    if (p.type === 'SOLID' && id) {
      const v = (await figma.variables.getVariableByIdAsync(id)).valuesByMode[mode];
      if (Math.abs(v.r - p.color.r) + Math.abs(v.g - p.color.g) + Math.abs(v.b - p.color.b) > 0.01) {
        out.push(figma.variables.setBoundVariableForPaint({ ...p, color: { r: v.r, g: v.g, b: v.b } }, 'color', await figma.variables.getVariableByIdAsync(id)));
        changed = true; n++; continue;
      }
    }
    out.push(p);
  }
  return changed ? out : null;
};
for (const id of ['2:15', '2:188', '2:359']) {
  const F = await figma.getNodeByIdAsync(id);
  for (const node of [F, ...F.findAll(() => true)]) {
    if ('fills' in node && Array.isArray(node.fills)) { const r = await fix(node.fills); if (r) node.fills = r; }
    if ('strokes' in node && Array.isArray(node.strokes)) { const r = await fix(node.strokes); if (r) node.strokes = r; }
  }
}
// rule rows: same padding for converted rows
for (const id of ['2:188', '2:359']) {
  const F = await figma.getNodeByIdAsync(id);
  for (const r of F.findOne(x => x.name === 'Cara menghitung').children.filter(c => c.name === 'Aturan')) { r.paddingTop = r.paddingBottom = 6; }
}
return { fixedPaints: n };

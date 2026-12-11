for (const [id, op] of [['2:566', 0.22], ['2:663', 0.3]]) {
  const F = await figma.getNodeByIdAsync(id);
  if (F.findOne(x => x.name === 'Cahaya atas')) continue;
  const e = figma.createEllipse(); e.name = 'Cahaya atas';
  F.insertChild(0, e); e.layoutPositioning = 'ABSOLUTE';
  e.resize(1200, 560); e.x = 120; e.y = -300;
  e.fills = [{ type: 'SOLID', color: { r: 0xE8/255, g: 0x83/255, b: 0x3A/255 }, opacity: op }];
  e.effects = [{ type: 'LAYER_BLUR', radius: 220, visible: true }];
}
return 'ok';

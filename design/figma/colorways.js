const B = await figma.getNodeByIdAsync('2:663');
const hex = h => ({ r: parseInt(h.slice(1,3),16)/255, g: parseInt(h.slice(3,5),16)/255, b: parseInt(h.slice(5,7),16)/255 });
const key = c => [c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
// rename logo everywhere in B first
await figma.loadFontAsync({ family: 'Red Hat Display', style: 'SemiBold' });
const logo = B.findOne(x => x.name === 'Logo'); logo.characters = 'Mighty';
const ways = {
  Biru:   { C2501B: '#2F6BFF', B5461A: '#2452C8', E8833A: '#5B8CFF', '5A2A14': '#13224A', '2A1A12': '#101A30' },
  Zamrud: { C2501B: '#0A7F57', B5461A: '#0A7F57', E8833A: '#19C48A', '5A2A14': '#0A3D2C', '2A1A12': '#0C2119' },
  Merah:  { C2501B: '#D7263D', B5461A: '#B81F33', E8833A: '#FF4D5E', '5A2A14': '#4A0F18', '2A1A12': '#2A1116' },
};
const recolorPaint = (p, map) => {
  if (p.type === 'SOLID') { const k = key(p.color); return map[k] ? { ...p, color: hex(map[k]) } : p; }
  if (p.type && p.type.startsWith('GRADIENT')) return { ...p, gradientStops: p.gradientStops.map(s => { const k = key(s.color); return map[k] ? { ...s, color: { ...hex(map[k]), a: s.color.a } } : s; }) };
  return p;
};
const out = {};
let i = 1;
for (const [name, map] of Object.entries(ways)) {
  const fullName = `Hero v2 / Gelap / ${name}`;
  let c = figma.currentPage.children.find(n => n.name === fullName);
  if (c) c.remove();
  c = B.clone(); c.name = fullName; c.x = B.x + i * (B.width + 120); c.y = B.y; i++;
  for (const n of [c, ...c.findAll(() => true)]) {
    if ('fills' in n && Array.isArray(n.fills)) n.fills = n.fills.map(p => recolorPaint(p, map));
    if ('strokes' in n && Array.isArray(n.strokes)) n.strokes = n.strokes.map(p => recolorPaint(p, map));
  }
  out[name] = c.id;
}
return out;

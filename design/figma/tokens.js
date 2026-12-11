const cols = await figma.variables.getLocalVariableCollectionsAsync();
let col = cols.find(c => c.name === 'Naik Berapa');
if (!col) col = figma.variables.createVariableCollection('Naik Berapa');
const mode = col.modes[0].modeId;
const existing = await figma.variables.getLocalVariablesAsync('COLOR');
const hex = h => ({ r: parseInt(h.slice(1,3),16)/255, g: parseInt(h.slice(3,5),16)/255, b: parseInt(h.slice(5,7),16)/255, a: 1 });
const tokens = {
  'warna/kapur': '#ECEEEA', 'warna/kertas': '#F8F9F6', 'warna/besi': '#1E2328', 'warna/karet': '#5B636B',
  'warna/garis': '#C9CDC8', 'warna/batang': '#9AA1A8',
  'piring/25kg': '#D2262B', 'piring/20kg': '#1F4FA8', 'piring/15kg': '#F2B705', 'piring/10kg': '#1E8A4C',
  'piring/5kg': '#FFFFFF', 'piring/kecil': '#7D858C',
};
const out = [];
for (const [name, v] of Object.entries(tokens)) {
  let va = existing.find(x => x.name === name && x.variableCollectionId === col.id);
  if (!va) va = figma.variables.createVariable(name, col, 'COLOR');
  va.setValueForMode(mode, hex(v));
  out.push(name);
}
const p1 = figma.root.children[0]; if (p1.name === 'Page 1' && p1.children.length === 0) p1.name = 'Desktop'; else await $page('Desktop');
return { collection: col.name, vars: out.length };

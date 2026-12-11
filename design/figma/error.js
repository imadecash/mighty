const F = await figma.getNodeByIdAsync('2:359');
const paint = async n => [figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}}, 'color', await $var(n))];
const tabel = F.findOne(x => x.name === 'Tabel set');
const s3 = tabel.findOne(x => x.name === 'Set 3').findOne(x => x.name === 'Input beban');
s3.strokes = await paint('warna/garis'); s3.strokeWeight = 1;
const s2r = tabel.findOne(x => x.name === 'Set 2').findOne(x => x.name === 'Input repetisi');
s2r.strokes = await paint('warna/galat'); s2r.strokeWeight = 2;
s2r.findOne(x => x.type === 'TEXT').visible = false;
const hasil = F.findOne(x => x.name === 'Lembar hasil');
hasil.children.forEach(c => c.remove());
// rules: none active (calc did not run)
const ra = F.findOne(x => x.name === 'Aturan aktif');
ra.name = 'Aturan'; ra.fills = [];
const sp = figma.createFrame(); sp.resize(18,18); sp.fills = []; ra.insertChild(0, sp); ra.children[1].remove();
const t = ra.findOne(x => x.type==='TEXT'); t.fills = await paint('warna/karet');
return { tabel: tabel.id, hasil: hasil.id };

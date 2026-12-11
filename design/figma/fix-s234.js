// S2: shorter heading, clip
const s2 = await figma.getNodeByIdAsync('3:1061');
s2.clipsContent = true;
const h2 = s2.findOne(x => x.name === 'H2'); await figma.loadFontAsync(h2.fontName); h2.characters = 'Coba dengan data contoh';
// S3: lanes hug, branch lines follow lane centres
const s3 = await figma.getNodeByIdAsync('3:1213');
const jalur = s3.findOne(x => x.name === 'Jalur');
const lanes = jalur.children;
for (const l of lanes) l.layoutSizingVertical = 'HUG';
const cab = s3.findOne(x => x.name === 'Cabang');
cab.resize(cab.width, jalur.height);
const top = jalur.absoluteTransform[1][2];
const cy = lanes.map(l => l.absoluteTransform[1][2] - top + l.height / 2);
const [vAll, vAct, hTop, hMid, hBot] = [cab.children[2], cab.children[3], cab.children[4], cab.children[5], cab.children[6]];
const inLine = cab.children[0], dot = cab.children[7];
inLine.y = cy[1] - 1;
vAll.y = cy[0]; vAll.resize(2, cy[2] - cy[0]);
vAct.y = cy[0]; vAct.resize(2, cy[1] - cy[0]);
hTop.y = cy[0] - 1; hMid.y = cy[1] - 1; hBot.y = cy[2] - 1; dot.y = cy[0] - 4;
// S4: wider lead
const s4 = await figma.getNodeByIdAsync('3:1262');
const lead = s4.findAll(x => x.type === 'TEXT').find(t => t.characters.startsWith('Tanpa akun')); lead.resize(640, lead.height);
return { cy, jalurH: jalur.height };

const f = await figma.getNodeByIdAsync("2:15");
await figma.loadFontAsync({family:"Archivo", style:"SemiBold"});
await figma.loadFontAsync({family:"Archivo Narrow", style:"SemiBold"});
let n = 0;
for (const t of f.findAllWithCriteria({types:["TEXT"]})) {
  if (t.fontName.family === "Inter") { t.fontName = { family: t.fontSize >= 40 ? "Archivo Narrow" : "Archivo", style: "SemiBold" }; n++; }
}
const list = f.findOne(x => x.name === "Daftar latihan");
const lbl = list.findOne(x => x.type === "TEXT" && x.characters === "Latihan");
const spacer = figma.createFrame(); spacer.name = "Jarak"; spacer.resize(10, 8); spacer.fills = [];
list.insertChild(list.children.indexOf(lbl) + 1, spacer); spacer.layoutSizingHorizontal = "FILL";
return { fixed: n };

const f = await figma.getNodeByIdAsync("2:15");
// 1) baseline-align "62,5" and "kg"
const num = f.findOne(x => x.name === "Beban berikutnya");
num.parent.counterAxisAlignItems = "BASELINE";
// 2) chart: past bars same tone, only "next" dark
const chart = f.findOne(x => x.name === "Grafik");
const karet = await $var("warna/karet"), garis = await $var("warna/garis");
for (const col of chart.children) for (const r of col.children) if (r.type === "FRAME" && r.boundVariables?.fills) {
  const id = r.fills[0]?.boundVariables?.color?.id;
  if (id === karet.id) { r.fills = [figma.variables.setBoundVariableForPaint(r.fills[0], "color", garis)]; }
}
return "ok";

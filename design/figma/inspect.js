const F = await figma.getNodeByIdAsync('2:188');
const out = [];
for (const inp of F.findAll(x => x.name === 'Input beban' || x.name === 'Input repetisi')) {
  const s = inp.strokes[0]; const id = s?.boundVariables?.color?.id;
  out.push([inp.parent.parent.name, inp.name, id ? (await figma.variables.getVariableByIdAsync(id)).name : 'raw', JSON.stringify(s.color), inp.strokeWeight]);
}
return out;

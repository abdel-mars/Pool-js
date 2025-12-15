function findExpression(nb, curr = 1, rule = "1") {
    if (curr === nb) return rule;
    if (curr > nb) return undefined;

  const addRes = findExpression(nb, curr + 4,`${rule} ${add4}`);
  if (addRes !== undefined) return addRes;

  const mulRes = findExpression(nb, curr * 2, `${rule} ${mul2}`);
  return mulRes;

    
}
// console.log(findExpression(8))


function sameAmount(str, reg1, reg2) {
    let g1 = new RegExp(reg1.source, "g")
    let g2 = new RegExp(reg2.source, "g")
    let res1 = str.match(g1)
    let res2 = str.match(g2)
    let count1 = res1 === null ? 0 : res1.length;
    let count2 = res2 === null ? 0 : res2.length;
    return count1 === count2
}

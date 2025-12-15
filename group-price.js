function groupPrice(str) {
    const price = /([$A-Z]{1,3})(\d+)\.(\d{2})/g
    const res = [];
    let match;

    while((match = price.exec(str)) !== null) {
        res.push([match[0], match[2], match[3]]);
    }
    return res;
}
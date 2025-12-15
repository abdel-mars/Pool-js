const reg = /\b\w*t(?=ion)\w*\b/g

function ionOut(str) {
    const ion = str.match(reg) || [];
    return ion.map(w => w.replace("ion", ""));
}

console.log(ionOut("notion"))
function slice(arg, s, e) {
    const check = typeof arg === 'string';
    const len = arg.length;
    let res = check ? "" : [];

    if (s < 0) {
        s = len + s;
    }
    if (e === undefined) {
        e = len;
    }
    if (e < 0) {
        e = len + e;
    }
    s = Math.max(0, s);
    e = Math.min(len, e);


    for (let i = s; i < e; i++) {
        if (check) {
            res += arg[i];
        } else {
            res.push(arg[i]);
        }
    }

    return res;
}

console.log(slice("abcdef", -3, -1))
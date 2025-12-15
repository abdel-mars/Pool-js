function reverse(arg) {
    let isStr = typeof arg === 'string';
    let res = isStr ? "" : [];

    for (let i = arg.length-1; i >= 0; i--) {
        if (isStr) {
            res += arg[i];
        } else {

            res.push(arg[i]);
        }
    }
    return res;
}

// console.log(reverse("mars"));
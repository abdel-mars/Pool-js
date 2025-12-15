function map(arr, fn) {
    let res = []
    for (let i = 0; i < arr.length; i++) {
        res.push(fn(arr[i], i, arr));
    }
    return res;
}

function flatMap(arr, fn) {
    let res = []
    for (let i = 0; i < arr.length; i++) {
        const ar = fn(arr[i], i, arr);
        if (Array.isArray(ar)) {
            for (let j = 0; j < ar.length; j++) {
                res.push(ar[j])
            }
        } else {

            res.push(ar);
        }
    }
    return res
}
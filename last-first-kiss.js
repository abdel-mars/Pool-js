function first(thing) {
    return thing[0];
}

function last(thing) {
    return thing.slice(-1)[0];
}

function kiss(thing) {
    return [last(thing), first(thing)];
}

// res = kiss([1, 2, 3, 4, 5, 6], [6, 1]);
// console.log(res);
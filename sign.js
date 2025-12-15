function sign(nb) {
    return nb > 0 ? 1 : (nb < 0 ? -1 : 0);
}

function sameSign(a, b) {
    return sign(a) === sign(b);
}

// const res = sameSign(-1, -4);
// console.log(res)
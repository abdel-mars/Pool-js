function repeat(str, nb) {
    let res = "";
    for (let i = 0; i < nb; i++) {
        res += str;
    }
    return res;
}

// console.log(repeat("mars", 10000));
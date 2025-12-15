function getInfo(n) {
    if (n === 0) return { sign: 1, int: 0, deci: 0 };

    let sign = n < 0 ? -1 : 1;
    let i = n * sign;
    let power = 10

    while ((i/power) > 1) {
        power *= 10;
    }
    power /= 10;
    let int = power;
    while (i - int > 1) {
        if (int + power <= i) {
            int += power;
        } else {
            power /= 10;
        }
    }
    const deci = i - int;
    return {sign, int, deci};
}


function round(n) {
    const {sign, int, deci} = getInfo(n);
    return sign * (deci >= 0.5 ? int + 1 : int);
}

function floor(n) {
    const {sign, int, deci} = getInfo(n);
    return sign === 1 ? int : (deci > 0 ? -(int+1) : -int);
}

function ceil(n) {
    const {sign, int, deci} = getInfo(n);
    return sign === 1 ? (deci > 0 ? int + 1 : int) : -int;
}

function trunc(n) {
    const {sign, int} = getInfo(n);
    return sign * int
}

// console.log(round(0))
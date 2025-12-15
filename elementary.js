function multiply(a,b) {
    if (a===0 || b===0) return 0;
    let isNeg = false;
    if (b < 0) {
        b=-b;
        isNeg = true;
    }
    let res = 0;
    for (let i = 0; i < b; i++) {
        res += a
    }
    if (isNeg) {
        res = -res;
    }
    return res;
}



function divide(a, b) {
    if (b===0) return NaN;
    let res = 0;
    let isNeg = false;

    if (a < 0 && b > 0){
        a = Math.abs(a);
        isNeg = true;
    } else if (b < 0 && a > 0) {
        b = Math.abs(b);
        isNeg = true;
    }
    a = Math.abs(a);
    b = Math.abs(b);
    while (a >= b) {
        a -= b;
        res++;
    }
    return isNeg ? -res : res;
}

function modulo(a,b) {
    if (b === 0) return NaN;
    const res = divide(a,b);
    return a - multiply(res,b)
}


// console.log(modulo(5,5))
// console.log(divide(2,2))
// console.log(multiply(5,5));
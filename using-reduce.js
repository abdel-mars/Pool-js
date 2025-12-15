function adder(arr, start = 0) {
    return arr.reduce((n, i) => n + i, start)
}

function sumOrMul(arr, start=0) {
    return arr.reduce((n, i) => i % 2 === 1 ? n + i : n * i, start);
}

function funcExec(arr,i=0) {
    return arr.reduce((n, fn) => fn(n),i)
}



// const funcs = [
//   x => x + 1,
//   x => x * 2,
//   x => x - 3,
// ];

// console.log(funcExec(funcs, 4));


// console.log(sumOrMul([1,2,3,4]))
console.log(adder([1,2,3,4,5]))
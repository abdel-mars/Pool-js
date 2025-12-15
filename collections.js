function arrToSet(arr) {
    return new Set(arr);
}

function arrToStr(arr) {
    return arr.join('');
}

function setToArr(set) {
    return [...set];
}

function setToStr(set) {
    return [...set].join('');
}

function strToArr(str) {
    return str.split('');
}

function strToSet(str) {
    return new Set(str);
}

function mapToObj(map) {
    const obj = {};
    for (let [key, value] of map) {
        obj[key] = value;
    }
    return obj;
}

function objToArr(obj) {
    return Object.values(obj);

}

function objToMap(obj) {
    return new Map(Object.entries(obj));
}

function arrToObj(arr) {
    const obj = {}
    arr.forEach((value, i) => {
        obj[i] = value;
    })
    return obj;
}

function strToObj(str) {
    const obj = {}
    for (let i = 0; i < str.length; i++) {
        obj[i] = str[i];
    }
    return obj;
}

function superTypeOf(val) {
    if (val === null) return 'null';
    if (Array.isArray(val)) return 'Array';
    if (val instanceof Map) return 'Map';
    if (val instanceof Set) return 'Set';
    if (typeof val === 'function') return 'Function';
    if (typeof val === 'object') return 'Object';
    if (typeof val === 'string') return 'String';
    if (typeof val === 'number') return 'Number';
    if (typeof val === 'undefined') return 'undefined';
}

// console.log(strToObj("hello"))

// console.log(arrToObj([1,2,3]))

// console.log(objToArr({a : 1, b : 2}));
// console.log(test1({a : 1, b : 2}));

// // let res = arrToSet([1,2,3,4,5])
// console.log(res);

// console.log(arrToStr([2,3,4]));
// console.log(setToArr({ 1:'a'}))

// console.log(strToArr("hello there"));

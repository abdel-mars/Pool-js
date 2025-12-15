function indexOf(arr, val, opI = 0) {
    for (let i = opI; i < arr.length; i++) {
        if (arr[i] === val) {
            return i;
        }
    }
    return -1;
}

function lastIndexOf(arr, val, opI = arr.length-1) {
    for (let i = opI; i >= 0; i--) {
        if (arr[i] === val) {
            return i;
        }
    }
    return -1;
}

function includes(arr, val) {
    return indexOf(arr, val) !== -1;
}

// const arr = [1,2,3]
// console.log(includes(arr, 9));
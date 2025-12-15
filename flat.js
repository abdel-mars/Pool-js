function flat(arr, deep = 1) {
    let res = [];

    for (let i  = 0; i < arr.length; i++) {
        const block = arr[i]
        if (Array.isArray(block) && deep > 0){
            res.push(...flat(block, deep - 1));
        } else {
            res.push(block);
        }

    }
    return res;
}





// const arr2 = [1, 2, [3, 4, [5, 6]]];
// console.log(arr2.flat(2));

// console.log(flat(arr2, 2)); 

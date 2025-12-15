// function Substring(str, s, e) {
//     let res = "";
//     for (let i = s; i < e && i < str.length; i++) {
//         res += str[i];
//     }
//     return res;
// }


function split(str, sep) {
    let res = [];
    if (sep === "") {
        for (let i = 0; i < str.length; i++) {
            res.push(str[i]);
        }
        return res;
    }

    let strR = "";
    let i = 0;

    while (i < str.length) {
        if (str.substring(i, i + sep.length) === sep) {
            res.push(strR);
            strR = "";
            i += sep.length;
        } else {
            strR += str[i];
            i++;
        }
    }
    // console.log(res)
    res.push(strR)
    return res;
}

function join(arr, sep) {
    let res = "";
    for (let i = 0; i < arr.length; i++) {
        res += arr[i];
        if (i !== arr.length-1) {
            res += sep;
        }
    }
    return res;
}

console.log(join(['ee', 'ff', 'g', ''], ','));
// console.log([1,2,3,4].join(" "));

// console.log(split('ggg - ddd - b', ' - '))
// console.log("mars was here".split(" "))



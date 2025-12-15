// function triangle(str, nb) {
//     let res = "";

//     for (let i = 0; i <= nb; i++) {
//         res += str.repeat(i);
//         if (i < nb && i !== 0) res += "\n"
//     }
//     return res;
// }


function triangle(str,nb) {
    if (nb === 0) return ""
    if (nb === 1) return str.repeat(1);
        return triangle(str, nb-1) + "\n" + str.repeat(nb);
    // console.log(res);
}

console.log(triangle("$", 5));

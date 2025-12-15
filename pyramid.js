function pyramid(str, nb) {
    let res = "";
    const lenStr = (2 * nb - 1) * str.length;

    for (let i = 1; i <= nb; i++) {
        const lineLen = (2 * i - 1) * str.length;
        
        const sp = " ".repeat((lenStr-lineLen) / 2);
        res += sp + str.repeat(2 * i -1 );
        if (i < nb) res += "\n";
    }
    return res;
}
console.log(pyramid('{}', 5));

function RNA(dna) {
    let res = "";

    for (let i = 0; i < dna.length; i++) {
        if (dna[i] === 'G') res += 'C';
        else if (dna[i] === 'C') res += 'G';
        else if (dna[i] === 'T') res += 'A';
        else if (dna[i] === 'A') res += 'U'; 
    }
    return res;
}

function DNA(str) {
    let res = "";

    for (let i = 0; i < str.length; i++) {
        if (str[i] === 'C') res += 'G';
        else if (str[i] === 'G') res += 'C';
        else if (str[i] === 'A') res += 'T';
        else if (str[i] === 'U') res += 'A';
    }
    return res;
}

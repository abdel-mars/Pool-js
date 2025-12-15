const vowels = /[aeio]/gi

function vowelDots(str) {
    let res = str.replace(vowels, "$&.")
    return res;
}

console.log(vowelDots("hholla"))
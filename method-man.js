function words(str) {
    return str.split(" ");
}

function sentence(arr) {
    return arr.join(" ")
}

function yell(str) {
    return str.toUpperCase();
}

function whisper(str) {
    return "*"+str.toLowerCase()+"*"
}

function capitalize(str) {
    return str[0].toUpperCase()+ str.slice(1).toLowerCase();
}
// const l1 = words("mars was here  ff");
// const l2 = sentence(['mars', 'was', 'here', '', 'ff'])
// const l3 = yell("mars was here");
// const l4 = whisper("MARS WAS HERE");
// const l5 = capitalize("maRS WAS HERE")
// console.log(l5);

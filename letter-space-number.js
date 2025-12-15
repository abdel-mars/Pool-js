const rejx = /[a-zA-z] \d(?![\da-zA-Z])/g;
function letterSpaceNumber(str) {     
    return (str.match(rejx) !== null ? str.match(rejx) : []);
}




console.log(letterSpaceNumber('I like 7up.'))

// const p = /\w/g
// console.log(text.match(p))
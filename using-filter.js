function filterShortStateName(arr) {
    return arr.filter((str) => str.length < 7)
}

function filterStartVowel(arr) {
        const vol = /^[aeiou]/i
        return arr.filter((str) => vol.test(str))
    }

function filter5Vowels(arr) {
    const vol = /[aeiou]/gi;
    return arr.filter(str => {
        const match = str.match(vol)
        return (match !== null && match.length >= 5)
    })
}

function filter1DistinctVowel(arr) {
    const vol = /[aeiou]/gi;
    return arr.filter(str => {
        const match = str.match(vol)
        if (!match) return false;
        const uni = new Set(match.map(v => v.toLowerCase()))
        return uni.size === 1;

    })
}

function  multiFilter(arr) {
    return arr.filter((obj => {
        const cap = obj.capital.length >= 8;
        const name = !/^[aeiou]/i.test(obj.name);
        const tag = /[aeiou]/i.test(obj.tag)
        const south = obj.region !== 'South';
        return cap && name && tag && south;
    }))
}

// console.log(filter1DistinctVowel(["No1", "uYes", "iyes", "OhiNO", "oiuaehello", "alabama"]))
// console.log(filter5Vowels(["No1", "uYes", "iyes", "OhiNO", "oiuaehello", "alabama"]))
// console.log(filterStartVowel(["No1", "uYes", "iyes", "OhiNO"]))
// console.log(filterShortStateName(["hello", "there", "thatoneismuchbegge"]))
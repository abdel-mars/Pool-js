function dayOfTheYear(date) {
    const d = new Date(date);
    const year = d.getUTCFullYear();
    const startYear = (Date.UTC(year, 0, 1))
    const c = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
    const res = Math.floor((c - startYear) / (1000*60*60*24))+1
    // console.log(res)
    // console.log(startYear)
    // console.log(year)
    return res;
}
console.log(

    dayOfTheYear(new Date('0001-01-01'))
)

function countLeapYears(date) {
    const d  = new Date(date);
    const year = d.getFullYear()-1
    const leaps = Math.floor(year / 4) - Math.floor(year / 100) + Math.floor(year / 400);
    // console.log(leaps);
    
    return leaps    -\``
}
        
// console.log(countLeapYears("2000-01-01"))
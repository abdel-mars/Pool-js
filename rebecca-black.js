function isFriday(Date) {
    return Date.getDay() === 5
}

function isWeekend(Date) {
    return Date.getDay() === 6 || Date.getDay() === 7;
}

function isLeapYear(Date) {
    const year = Date.getFullYear();
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

function isLastDayOfMonth(date) {
    const d = new Date(date)
    d.setDate(d.getDate() + 1)
    return d.getDate() === 1;
}
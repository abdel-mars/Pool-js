function addWeek(dates) {
    const d = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
         "secondMonday", "secondTuesday", "secondWednesday", "secondThursday",
          "secondFriday", "secondSaturday", "secondSunday"];

    const base = new Date("0001-01-01");
    const msInDay = 24 * 60 * 60 * 1000;
    const time = Math.floor((dates - base) / msInDay);
    console.log(time)
    let res = d[time % 14]
    console.log(res)
    return res;
    
}

// timeTravel({ date, hour, minute, second })


function timeTravel(obj) {
    let {date, hour, minute, second} = obj;
    date.setHours(hour);
    date.setMinutes(minute);
    date.setSeconds(second);
    return date;
}

// console.log(timeTravel({
//   date: new Date('2020-05-29 23:25:22'),
//   hour: 21,
//   minute: 22,
//   second: 22,
// }).toString())

// addWeek(new Date('0001-01-01')) // Output: Monday
// addWeek(new Date('0001-01-02')) // Output: Tuesday
// addWeek(new Date('0001-01-07')) // Output: Sunday
// addWeek(new Date('0001-01-08')) // Output: secondMonday
// addWeek(new Date('0001-01-09')) // Output: secondTuesday

// Output: Fri May 29 2020 21:22:22 GMT+0100 (Western European Summer Time)


function matches(cronV, value){
    return cronV === '*' || Number(cronV) === value;
}

function matchCron(cron, date) {  
    const d = new Date(date)
    const min = d.getMinutes();
    const hour = d.getHours();
    const day = d.getDate();
    const month = d.getMonth()+1;
    let weekDay = d.getDay();
    if (weekDay === 0) weekDay = 7;
    const [cronMin, cronHour, cronDay, cronMonth, cronWeekDay] = cron.split(" ");
    return (
    matches(cronMin, min) &&
    matches(cronHour, hour) &&
    matches(cronDay, day) &&
    matches(cronMonth, month) &&
    matches(cronWeekDay, weekDay)
    );    
}

const test = matchCron("9 * * * *", "2020-05-30 18:09:00")
console.log(test)
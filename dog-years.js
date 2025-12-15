function dogYears(planet, age) {
    const earthYearsSec = 31557600;
    const period = {
        earth : 1.0,
        mercury : 0.2408467,
        venus : 0.61519726,
        mars : 1.8808158,
        jupiter : 11.862615,
        saturn : 29.447498,
        uranus : 84.016846,
        neptune : 164.79132

    };

    const earthYears = age/earthYearsSec;
    const planetYears = earthYears/period[planet];
    const dogAge = planetYears*7;
    return parseFloat(dogAge.toFixed(2));
}

const res = dogYears("earth", 1000000000);
console.log(res);
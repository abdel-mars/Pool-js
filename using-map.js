// const arr = [
//   {
//     city: 'los Angeles',
//     temperature: '  101 °F   ',
//   },
//   {
//     city: 'san Francisco',
//     temperature: ' 84 ° F   ',
//   },
// ]

function citiesOnly(arr) {
    return arr.map((obj) => obj.city)
}

function upperCasingStates(arr) {
    return arr.map((ele) => (capitalizeEachWord(ele)))
}
console.log(upperCasingStates(['alabama', 'new jersey']));

function fahrenheitToCelsius(arr) {
  return arr.map(ele => {
    let temp = ele.replace(/\s+/g, '');
    temp = temp.replace('°F', '');
    const f = Number(temp);
    const c = Math.floor((f - 32) * 5 / 9);
    return c + '°C';
  });
}


function trimTemp(arr) {
  return arr.map(obj => {
    return {
      ...obj,
      temperature: obj.temperature.replace(/\s+/g, '')
    };
  });
}


function capitalizeEachWord(str) {
  return str.split(" ").map(word => word[0].toUpperCase() + word.slice(1).toLowerCase()).join(" ");
}

function tempForecasts(arr) {
  return arr.map(obj => {
const trimmedTemp = obj.temperature.replace(/\s+/g, '').replace('°F', '');
    const celsius = fahrenheitToCelsius([trimmedTemp])[0];
    const city = capitalizeEachWord(obj.city);
    const state = capitalizeEachWord(obj.state);

    return `${celsius}elsius in ${city}, ${state}`;
  });
}

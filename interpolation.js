function interpolation({step,start, end, callback, duration}) {
    let interval = (end-start)/step
    let delay = duration/step;
    for (let i = 0; i < step; i++) {
        let x = start + interval * i;
        let y = delay * (i+1)

        setTimeout(() => {
            callback([x,y])
        },y)
    }
}

// function test() {
//   interpolation({
//     step: 15,
//     start: 0,
//     end: 10,
//     duration: 5000,
//     callback: ([x, y]) => {
//       console.log(`called [${x}, ${y}]`);
//     }
//   });
// }

// test();

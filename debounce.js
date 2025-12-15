function debounce(func, delay) {
    let time;

    return function(...args) {
        clearTimeout(time)
        time = setTimeout(() => {
            func.apply(this, args); }, delay);

    }
}


function opDebounce(func, delay, lead = false) {
    let time;
    let used = false;

    return function(... args) {
        if (lead && !used) {
            func.apply(this, args);
            used = true;
        }

        clearTimeout(time)
        time = setTimeout(() => {
            if (!lead) {
                func.apply(this, args);
            }
            used = false;
            }, delay);
        }
    }


// const tst = () => console.log('hola')
// const debouncRes = debounce(tst, 1000)
// const opDebounceRes = opDebounce(tst, 1000, true)
// debouncRes()
// opDebounceRes()
function throttle(func, delay) {
    let lastCall = 0
    
    return function(...args) {

        let now = Date.now()
        if (now-lastCall >= delay) {
            func.apply(this, args)
            lastCall = now;
        }

    }
}


function opThrottle(func, delay, { trailing = false, leading = false } = {}) {
    let lastCall = 0;
    let timerId = null;
    let savedArgs = null;
    let savedThis = null;

    return function (...args) {
        const now = Date.now();

        if (!lastCall && !leading) {
            lastCall = now;
        }

        const remaining = delay - (now - lastCall);
        savedArgs = args;
        savedThis = this;

        if (remaining <= 0) {
            if (timerId) {
                clearTimeout(timerId);
                timerId = null;
            }
            if (leading) {
                func.apply(savedThis, savedArgs);
                lastCall = now;
            } else if (trailing) {
                timerId = setTimeout(() => {
                    func.apply(savedThis, savedArgs);
                    lastCall = Date.now();
                    timerId = null;
                }, delay);
            }
        } else if (trailing && !timerId) {
            timerId = setTimeout(() => {
                func.apply(savedThis, savedArgs);
                lastCall = Date.now();
                timerId = null;
            }, remaining);
        }
    };
}

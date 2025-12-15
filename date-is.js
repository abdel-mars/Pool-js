function isValid(date) {
    if (date instanceof Date) {
        return !isNaN(date.getTime());
    } else if (typeof date === "number") {
        let d = new Date(date);
        return !isNaN(d.getTime());
    }
    return false;
}

function isAfter(first, second) {
    return new Date(first) > new Date(second);
}

function isBefore(first, second) {
    return new Date(first) < new Date(second)
}

function isFuture(date) {
    if (isValid(date)) {
        return new Date(date) > Date.now()
    }
    return false;
}

function isPast(date) {
    if(isValid(date)) {
        return new Date(date) < Date.now();
    }
    return false;
}


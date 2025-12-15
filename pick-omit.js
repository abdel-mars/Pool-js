function pick(obj, keys) {
    const res = {}
    const keylist = Array.isArray(keys) ? keys : [keys]

    for (let key of keylist) {
        if(Object.prototype.hasOwnProperty.call(obj,key)) res[key]= obj[key];
    }
    return res;
}

function omit(obj, keys) {
    const res = {}
    const keylist = Array.isArray(keys) ? keys : [keys]
    for (let key of Object.keys(obj)) {
        if (!keylist.includes(key)) res[key] = obj[key]
    }
    return res;
}
function getURL(str) {
    const url = /https?:\/\/[^\s]+/g;
    return str.match(url) || [];
}

function greedyQuery(str) {
    const url = getURL(str);
    return url.filter(url => {
        const query = url.split('?')[1];
        if (!query) return false;
        const parm = query.split('&');
        return parm.length >= 3;
    })
}

function notSoGreedy(str) {
        const url = getURL(str);
    return url.filter(url => {
        const query = url.split('?')[1];
        if (!query) return false;
        const parm = query.split('&');
        return parm.length >= 2 && parm.length <= 3;
    })
}

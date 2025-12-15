function get(src, path) {
    let keys = path.split('.');
    let up = src;

    for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        if (!(key in up)) return undefined;
        up = up[key];
    }
    // console.log(key);
    return up
}
const src = { nested: { key: 'peekaboo' } }
const path = 'nested.key'
console.log(get(src, path));
const hashCode = str =>
  (
    [...str].reduce((h, c) => (h = (h << 5) - h + c.charCodeAt(0)) & h, 0) >>> 0
  ).toString(36)



function blockChain(data, prev = { index: 0, hash: '0' }) {
    const stringIFY = JSON.stringify(data);
    const index = prev.index + 1
    const StrAll = `${index}${prev.hash}${stringIFY}`;
    const hash = hashCode(StrAll);

    return {
        index : index,
        hash,
        data,
        prev,
        chain : function(nextData) {
            return blockChain(nextData, this);
        }
    };
}

// const first = blockChain({a:1});
// console.log(first)

// const sec = first.chain({b:2});
// console.log(sec);

// const third = sec.chain({c:3});
// console.log(third)

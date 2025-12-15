// import {deepCopy} from './deep-copy.js';
function deepCopy(obj) {
    if (obj instanceof RegExp) return new RegExp(obj.source, obj.flags);
    if (obj===null || typeof obj !== 'object') return obj

    if(Array.isArray(obj)) {
        const copyArr = []
        for (let i = 0; i < obj.length; i++) {
            copyArr[i] = deepCopy(obj[i]);
        }
        return copyArr;
    }   
    const copyObj = {}
    for(const key in obj) {
        if(Object.prototype.hasOwnProperty.call(obj,key)){
            copyObj[key] = deepCopy(obj[key]);
        }
    }
    return copyObj;
}
function replica(target, ...sources) {
  for (const src of sources) {
    if (src && typeof src === 'object') {
      for (const key in src) {
        if (Object.hasOwn(src, key)) {
          const val = src[key];
          const exe = target[key];

          if (
            typeof val === 'object' &&
            val !== null &&
            !Array.isArray(val) &&
            typeof exe === 'object' &&
            exe !== null &&
            !Array.isArray(exe)
          ) {
            replica(exe, val);
          } else {
            target[key] = deepCopy(val);
          }
        }
      }
    }
  }
  return target;
}

// console.log(replica({ a: { b: 1 } }, { a: { b: 2 } }));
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
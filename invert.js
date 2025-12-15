function invert(obj) {
    let res ={}
    for (let key in obj) {
      
            if (Object.prototype.hasOwnProperty.call(obj, key)) {
      
                
                res[obj[key]] = key
            }
    
        // console.log("res ", res)
        // console.log("key", key)
        // console.log("obj", obj)
    }
    return res;
    // return obj.map(([key,value]) => [value,key])
}

// const obj= { f: 5, __proto__: { d: 6 } }, { 5: 'f' }

// console.log(invert(obj))
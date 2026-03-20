function deepComp(a, b) {

    if (a === b) return true;

    if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) {
        return false;
    }
  
    let keysA = Object.keys(a);
    let keysB = Object.keys(b);

    if (keysA.length !== keysB.length) return false;

    for (let key of keysA) {

        if (!keysB.includes(key)) return false;

        let valA = a[key];
        let valB = b[key];

        if (typeof valA === "object" && valA !== null &&
            typeof valB === "object" && valB !== null) {

            if (!deepComp(valA, valB)) return false;

        } else {
            if (valA !== valB) return false;
        }
    }

    return true;
}


let a={x:[1,2,3,4,5], y:0, z: {m:'test', n:false}};
let b={x:[1,2,3,4,5], y:0, z: {m:'test', n:false}};
let c={x:[1,2,3,4,5,6], y:0, z: {m:'test', n:false}};
let d={x:[1,2,3,4], y:0, z: {m:'test', n:false}};
let e={x:[1,2,3,4,5], y:0, z: {m:'test', n:true}};
let f={x:[1,2,3,4,5], y:-1, z: {m:'test', n:false}};

console.log(deepComp(a,b)); // true
console.log(deepComp(a,c)); // false
console.log(deepComp(a,d)); // false
console.log(deepComp(a,e)); // false
console.log(deepComp(a,f)); // false
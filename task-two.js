//это задание 3
let n = 100;
let m = 0;

let range = Math.abs(m - n);
let NumberInRange = Math.round(Math.random() * range);
let min = Math.min(n, m);

console.log(min + NumberInRange);

let range2 = Math.abs(m - n);
let NumberInRange2 = Math.round(Math.random() * range);
let min2 = Math.min(n, m);

console.log(min2 + NumberInRange2);

let b = min + NumberInRange;
let b2 = min2 + NumberInRange2;

console.log("b > b2 :");
console.log(b > b2);

console.log("b < b2 :");
console.log(b < b2);

console.log("b <= b2 :");
console.log(b <= b2);

console.log("b >= b2 :");
console.log(b >= b2);

console.log("b === b2 :");
console.log(b === b2);

console.log("b !== b2 :");
console.log(b !== b2);
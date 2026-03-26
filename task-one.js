//это задание 2
let a = 13.123456789;
let b = 2.123;
let n = 5;

let a2 = Math.floor((a - Math.floor(a)) * Math.pow(10, n));
let b2 = Math.floor((b - Math.floor(b)) * Math.pow(10, n));
console.log(a2);
console.log(b2);
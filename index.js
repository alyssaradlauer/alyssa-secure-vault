let code1;
code1 = 7 + 3;
//console.log(code1);
let code2 = (100 - 20) / 2;
//console.log(code2);

let code3 = 119 % 40;
console.log(code3);

const message = "The vault has been secured. The combination is: ";
let codeA = code1 + "-" + code2 + "-" + code3;

let codeB = `${code1}-${code2}-${code3}`;

console.log(message);
console.log(codeA);
console.log(codeB);

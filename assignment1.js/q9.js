const num = Number(prompt("Enter a number:"));
const parity = num % 2 === 0 ? "even" : "odd";
console.log(`The number is ${parity}.`);
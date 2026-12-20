const age = Number(prompt("Enter age:"));
const isCitizen = prompt("Are you a citizen (true/false)?").toLowerCase() === "true";
const isEligible = age >= 18 && isCitizen;
console.log(`Eligible to vote: ${isEligible}`);


let math = Number(prompt("Enter Math score:"));
let science = Number(prompt("Enter Science score:"));

let eligibility = math >= 90 && science >= 85;

console.log("Scholarship Eligibility:", eligibility);
const weight = Number(prompt("Enter weight (kg):"));
const height = Number(prompt("Enter height (m):"));

const bmi = weight / (height * height);
const category =
  bmi < 18.5
    ? "Underweight"
    : bmi >= 18.5 && bmi < 24.9
      ? "Normal weight"
      : bmi >= 25 && bmi < 29.9
        ? "Overweight"
        : "Obesity";

console.log(`BMI: ${bmi.toFixed(2)}`);
console.log(`Category: ${category}`);


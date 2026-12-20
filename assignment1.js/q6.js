const length = Number(prompt("Enter length:"));
const width = Number(prompt("Enter width:"));

const perimeter = 2 * (length + width);
const area = length * width;
const isPerimeterGreater = perimeter > area;

console.log(`Perimeter: ${perimeter}`);
console.log(`Area: ${area}`);
console.log(`Is perimeter greater than area? ${isPerimeterGreater}`);

const readline = require("readline-sync");
const chalk = require("chalk");

let num1 = Number(readline.question("Enter first number: "));
let num2 = Number(readline.question("Enter second number: "));

console.log("1. Addition");
console.log("2. Subtraction");
console.log("3. Multiplication");
console.log("4. Division");

let choice = readline.question("Choose operation: ");

if (choice == 1) {
    console.log(chalk.green("Result: " + (num1 + num2)));
}
else if (choice == 2) {
    console.log(chalk.yellow("Result: " + (num1 - num2)));
}
else if (choice == 3) {
    console.log(chalk.blue("Result: " + (num1 * num2)));
}
else if (choice == 4) {
    if (num2 == 0) {
        console.log(chalk.red("Cannot divide by zero"));
    } else {
        console.log(chalk.magenta("Result: " + (num1 / num2)));
    }
}
else {
    console.log(chalk.red("Invalid choice"));
}

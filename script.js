
const result = document.getElementById("result");
const previous = document.getElementById("previous");

let firstNumber = "";
let operator = "";
let secondNumber = "";
let isNewNumber = false;

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.innerText;

        // Clear calculator
        if (value === "AC") {
            firstNumber = "";
            secondNumber = "";
            operator = "";
            result.innerText = "0";
            previous.innerText = "";
            return;
        }

        // Number buttons
        if (!isNaN(value) || value === ".") {

            if (isNewNumber) {
                result.innerText = "0";
                isNewNumber = false;
            }

            if (value === "." && result.innerText.includes(".")) return;

            if (result.innerText === "0" && value !== ".") {
                result.innerText = value;
            } else {
                result.innerText += value;
            }

            return;
        }

        // Percentage
        if (value === "%") {
            result.innerText = Number(result.innerText) / 100;
            return;
        }

        // Plus or minus
        if (value === "+/-") {
            result.innerText = Number(result.innerText) * -1;
            return;
        }

        // Calculate result
        if (value === "=") {

            if (firstNumber === "" || operator === "") return;

            secondNumber = result.innerText;

            let a = Number(firstNumber);
            let b = Number(secondNumber);
            let answer;

            if (operator === "+") answer = a + b;
            if (operator === "−") answer = a - b;
            if (operator === "×") answer = a * b;
            if (operator === "÷") {
                answer = b === 0 ? "Error" : a / b;
            }

            previous.innerText = `${firstNumber} ${operator} ${secondNumber} =`;
            result.innerText = answer === "Error"
                ? answer
                : String(Number(answer.toFixed(8)));

            firstNumber = "";
            secondNumber = "";
            operator = "";
            isNewNumber = true;

            return;
        }

        // Mathematical operators
        if (["+", "−", "×", "÷"].includes(value)) {

            firstNumber = result.innerText;
            operator = value;
            isNewNumber = true;

            previous.innerText = `${firstNumber} ${operator}`;
        }

    });

});

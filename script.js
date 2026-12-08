
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;
let justCalculated = false;
let currentInput = "0";

// Display the current expression
function updateDisplay() {
    if (operator !== null) {
        if (waitingForSecondNumber) {
            display.textContent =
                firstNumber + " " + operator;
        } else {
            display.textContent =
                firstNumber + " " + operator + " " + currentInput;
        }
    } else {
        display.textContent = currentInput;
    }
}

// Enter numbers
function inputNumber(number) {
    if (currentInput === "Error") {
        clearCalculator();
    }

    if (waitingForSecondNumber || justCalculated) {
        currentInput = number;
        waitingForSecondNumber = false;
        justCalculated = false;
    } else if (currentInput === "0") {
        currentInput = number;
    } else {
        currentInput += number;
    }

    updateDisplay();
}

// Enter decimal numbers
function inputDecimal() {
    if (currentInput === "Error") {
        clearCalculator();
    }

    if (waitingForSecondNumber || justCalculated) {
        currentInput = "0.";
        waitingForSecondNumber = false;
        justCalculated = false;
    } else if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}

// Clear the calculator
function clearCalculator() {
    firstNumber = null;
    operator = null;
    waitingForSecondNumber = false;
    justCalculated = false;
    currentInput = "0";

    updateDisplay();
}

// Perform arithmetic operations
function calculate(a, b, op) {
    if (op === "+") {
        return a + b;
    } else if (op === "−") {
        return a - b;
    } else if (op === "×") {
        return a * b;
    } else if (op === "÷") {
        if (b === 0) {
            return "Error";
        }
        return a / b;
    }
}

// Select an operator
function chooseOperator(nextOperator) {
    if (currentInput === "Error") {
        return;
    }

    if (operator !== null && !waitingForSecondNumber) {
        const result = calculate(
            firstNumber,
            Number(currentInput),
            operator
        );

        if (result === "Error" || !Number.isFinite(result)) {
            currentInput = "Error";
            firstNumber = null;
            operator = null;
            updateDisplay();
            return;
        }

        firstNumber = result;
    } else if (operator === null) {
        firstNumber = Number(currentInput);
    }

    operator = nextOperator;
    currentInput = String(firstNumber);
    waitingForSecondNumber = true;
    justCalculated = false;

    updateDisplay();
}

// Calculate and display the result
function showResult() {
    if (
        operator === null ||
        waitingForSecondNumber ||
        currentInput === "Error"
    ) {
        return;
    }

    const secondNumber = Number(currentInput);
    const result = calculate(
        firstNumber,
        secondNumber,
        operator
    );

    if (result === "Error" || !Number.isFinite(result)) {
        currentInput = "Error";
    } else {
        currentInput = String(
            Number(result.toPrecision(12))
        );
    }

    firstNumber = null;
    operator = null;
    waitingForSecondNumber = false;
    justCalculated = true;

    updateDisplay();
}

// Make the buttons work
buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        const value = button.textContent.trim();

        if (button.classList.contains("clear")) {
            clearCalculator();
        } else if (button.classList.contains("equals")) {
            showResult();
        } else if (button.classList.contains("decimal")) {
            inputDecimal();
        } else if (button.classList.contains("operator")) {
            chooseOperator(value);
        } else {
            inputNumber(value);
        }
    });
});
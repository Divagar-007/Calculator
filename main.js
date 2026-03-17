// main.js

import { add, subtract, multiply, divide } from './math.js';
import logResult from './math.js';

document.getElementById("calcBtn").addEventListener("click", function () {

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let operator = document.getElementById("operator").value;

    let result;

    switch (operator) {
        case "+": result = add(num1, num2); break;
        case "-": result = subtract(num1, num2); break;
        case "*": result = multiply(num1, num2); break;
        case "/": result = divide(num1, num2); break;
        default: result = "Invalid";
    }

    document.getElementById("result").innerText = "Result: " + result;

    logResult(result);
});
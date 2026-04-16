const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let currentInput = '';
let operator = '';
let previousInput = '';

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (value >= '0' && value <= '9' || value === '.') {
            currentInput += value;
            display.value = currentInput;
        } else if (value === 'C') {
            currentInput = '';
            operator = '';
            previousInput = '';
            display.value = '';
        } else if (value === '=') {
            if (previousInput && operator && currentInput) {
                const result = calculate(previousInput, currentInput, operator);
                display.value = result;
                currentInput = result.toString();
                operator = '';
                previousInput = '';
            }
        } else {
            if (currentInput) {
                if (previousInput && operator) {
                    const result = calculate(previousInput, currentInput, operator);
                    display.value = result;
                    previousInput = result.toString();
                } else {
                    previousInput = currentInput;
                }
                operator = value;
                currentInput = '';
            }
        }
    });
});

function calculate(a, b, op) {
    a = parseFloat(a);
    b = parseFloat(b);
    switch (op) {
        case '+':
            return a + b;
        case '-':
            return a - b;
        case '*':
            return a * b;
        case '/':
            return b !== 0 ? a / b : 'Error';
        default:
            return 0;
    }
}
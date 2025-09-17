// Get reference to the display element
const display = document.getElementById('display');

// Variable to track current calculation
let currentInput = '';

/**
 * Appends a character to the display
 * @param {string} char - The character to append (number, operator, or decimal)
 */
function appendToDisplay(char) {
    // Prevent multiple decimal points in the same number
    if (char === '.' && currentInput.includes('.') && !isOperatorAtEnd()) {
        return;
    }

    // Prevent multiple consecutive operators
    if (isOperator(char) && isOperatorAtEnd()) {
        return;
    }

    // Add the character to current input
    currentInput += char;

    // Update the display
    display.value = currentInput;
}

/**
 * Checks if the last character is an operator
 * @returns {boolean} True if last character is an operator
 */
function isOperatorAtEnd() {
    const operators = ['+', '-', '*', '/'];
    const lastChar = currentInput.slice(-1);
    return operators.includes(lastChar);
}

/**
 * Checks if a character is an operator
 * @param {string} char - The character to check
 * @returns {boolean} True if the character is an operator
 */
function isOperator(char) {
    return ['+', '-', '*', '/'].includes(char);
}

/**
 * Clears the display and resets the calculator
 */
function clearDisplay() {
    currentInput = '';
    display.value = '';
}

/**
 * Performs the calculation using JavaScript's eval function
 * Note: In production, you might want to use a safer alternative to eval
 */
function calculate() {
    try {
        // Check if there's anything to calculate
        if (!currentInput) {
            display.value = '0';
            return;
        }

        // Replace × with * for proper evaluation
        const expression = currentInput.replace(/×/g, '*');

        // Use JavaScript's built-in eval function to calculate
        // WARNING: eval can be dangerous if used with user input in real applications
        // For learning purposes only - consider using a math parser library for production
        const result = eval(expression);

        // Handle division by zero
        if (!isFinite(result)) {
            display.value = 'Error';
            currentInput = '';
            return;
        }

        // Round to 8 decimal places to avoid floating point precision issues
        const roundedResult = Math.round(result * 100000000) / 100000000;

        // Update display with result
        display.value = roundedResult;

        // Set current input to the result for continued calculations
        currentInput = roundedResult.toString();

    } catch (error) {
        // Handle any calculation errors
        display.value = 'Error';
        currentInput = '';
    }
}

/**
 * Keyboard support for the calculator
 * Allows users to type numbers and operators using keyboard
 */
document.addEventListener('keydown', function(event) {
    const key = event.key;

    // Allow numbers 0-9
    if (/[0-9]/.test(key)) {
        appendToDisplay(key);
    }

    // Allow operators
    else if (['+', '-', '*', '/'].includes(key)) {
        appendToDisplay(key);
    }

    // Allow decimal point
    else if (key === '.') {
        appendToDisplay('.');
    }

    // Enter key for calculation
    else if (key === 'Enter' || key === '=') {
        event.preventDefault(); // Prevent form submission if any
        calculate();
    }

    // Escape key for clear
    else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    }

    // Backspace key for deleting last character
    else if (key === 'Backspace') {
        currentInput = currentInput.slice(0, -1);
        display.value = currentInput;
    }
});

/**
 * Initialize the calculator
 * Sets focus to display and ensures clean state
 */
function initCalculator() {
    clearDisplay();
    display.focus();
}

// Initialize calculator when page loads
window.addEventListener('load', initCalculator);

// Additional feature: Button press animation feedback
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mousedown', () => {
        button.style.transform = 'scale(0.95)';
    });

    button.addEventListener('mouseup', () => {
        button.style.transform = '';
    });

    button.addEventListener('mouseleave', () => {
        button.style.transform = '';
    });
});
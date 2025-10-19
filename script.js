const display = document.getElementById('display');
const buttons = document.querySelector('.buttons');
const clearButton = document.querySelector('[data-action="clear"]'); // Get AC button specifically

// Store the current state of the calculator
let firstOperand = null;
let operator = null;
let waitingForSecondOperand = false; 

// Object containing the math functions with precision fix
const performCalculation = {
    '÷': (first, second) => {
        if (second === 0) {
            return "Error"; // Prevent division by zero
        }
        const result = first / second;
        return parseFloat(result.toFixed(8)); // Increased precision for calculator operations
    },
    '×': (first, second) => {
        const result = first * second;
        return parseFloat(result.toFixed(8));
    },
    '+': (first, second) => {
        const result = first + second;
        return parseFloat(result.toFixed(8));
    },
    '−': (first, second) => {
        const result = first - second;
        return parseFloat(result.toFixed(8));
    },
};

// --- VISUAL MANAGEMENT FUNCTIONS ---

function removeDepressedState() {
    // Remove the 'is-depressed' class from ALL operator buttons
    const operators = document.querySelectorAll('.operator');
    operators.forEach(op => op.classList.remove('is-depressed'));
}

function getOperatorAction(operatorSymbol) {
    if (operatorSymbol === '÷') return 'divide';
    if (operatorSymbol === '×') return 'multiply';
    if (operatorSymbol === '−') return 'subtract';
    if (operatorSymbol === '+') return 'add';
    return null;
}

function updateOperatorVisuals(nextOperator) {
    removeDepressedState();
    
    // Find the button corresponding to the active operator and add the depressed class
    const button = document.querySelector(`.operator[data-action="${getOperatorAction(nextOperator)}"]`);
    if (button) {
        button.classList.add('is-depressed');
    }
}

// --- CORE LOGIC FUNCTIONS ---

function resetCalculator() {
    display.textContent = '0';
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = false;
    
    removeDepressedState(); // Remove active state when reset
    clearButton.textContent = 'AC'; // Reset AC button text
}

// Handle 'AC'/'C' functionality
function clearEntryOrAll() {
    if (display.textContent !== '0') {
        display.textContent = '0'; // Clear current entry
    } else {
        resetCalculator(); // If display is 0, clear all state
    }
    clearButton.textContent = 'AC'; // Always reset to AC after a clear action
    removeDepressedState();
}

function inputDigit(digit) {
    removeDepressedState(); // Entering a digit removes operator highlight

    if (waitingForSecondOperand === true) {
        display.textContent = digit;
        waitingForSecondOperand = false;
    } else if (digit === '.') {
         if (!display.textContent.includes('.')) {
            display.textContent += digit;
        }
    } else {
        // Limit display to prevent overflow, adjust as needed
        if (display.textContent.length < 9) { 
            display.textContent = display.textContent === '0' ? digit : display.textContent + digit;
        }
    }
    // If display is not 0, change AC to C
    if (display.textContent !== '0') {
        clearButton.textContent = 'C';
    } else {
        clearButton.textContent = 'AC';
    }
}

function handleOperator(nextOperator) {
    const inputValue = parseFloat(display.textContent);

    if (operator && waitingForSecondOperand) {
        operator = nextOperator;
        updateOperatorVisuals(nextOperator);
        return;
    }

    if (firstOperand === null) {
        firstOperand = inputValue;
    } else if (operator) {
        const result = performCalculation[operator](firstOperand, inputValue);
        
        if (result === "Error") {
            display.textContent = "Error";
            firstOperand = null;
            operator = null;
            removeDepressedState();
            clearButton.textContent = 'AC';
            return;
        }

        display.textContent = String(result);
        firstOperand = result;
    }

    waitingForSecondOperand = true;
    operator = nextOperator;
    
    updateOperatorVisuals(nextOperator);
    clearButton.textContent = 'AC'; // After selecting operator, AC means All Clear
}

// --- NEW FUNCTIONS FOR +/- and % ---

function handleNegate() {
    let currentValue = parseFloat(display.textContent);
    display.textContent = String(currentValue * -1);
}

function handlePercentage() {
    let currentValue = parseFloat(display.textContent);
    display.textContent = String(currentValue / 100);
}

// --- EVENT LISTENERS ---

// Button Clicks
buttons.addEventListener('click', (event) => {
    const { target } = event; 
    const action = target.dataset.action;
    const buttonText = target.textContent;

    if (!target.matches('button')) {
        return; 
    }

    // Handle AC/C button
    if (action === 'clear') {
        clearEntryOrAll();
        return;
    }

    // Handle Negate button
    if (action === 'negate') {
        handleNegate();
        return;
    }

    // Handle Percentage button
    if (action === 'percentage') {
        handlePercentage();
        return;
    }

    if (action === 'calculate') {
        if (firstOperand === null || operator === null) return;
        handleOperator(operator); 
        waitingForSecondOperand = true;
        operator = null; // Clear operator after final calculation
        removeDepressedState(); 
        clearButton.textContent = 'AC'; // After final calculation, AC means All Clear
        return;
    }

    // If an operator button (orange ones)
    if (target.className.includes('operator')) { // Check for class 'operator'
        handleOperator(buttonText); // Pass the symbol directly
        return;
    }
    
    // Default: Must be a number or decimal
    inputDigit(buttonText);
});


// Keyboard Support
function mapKeyToButton(key) {
    if (/[0-9]/.test(key) || key === '.') {
        inputDigit(key);
    } else if (key === 'Enter' || key === '=') {
        document.querySelector('[data-action="calculate"]').click();
    } else if (key === '+') {
        document.querySelector('[data-action="add"]').click();
    } else if (key === '-') {
        document.querySelector('[data-action="subtract"]').click();
    } else if (key === '*' || key === 'x') {
        document.querySelector('[data-action="multiply"]').click();
    } else if (key === '/' || key === 'Divide') {
        document.querySelector('[data-action="divide"]').click();
    } else if (key === 'Backspace') { // Handle backspace for clear
        clearEntryOrAll();
    } else if (key === '%') {
        handlePercentage();
    } else if (key === '_') { // Common key for +/- (adjust if preferred)
        handleNegate();
    }
}

document.addEventListener('keydown', (e) => {
    e.preventDefault(); 
    mapKeyToButton(e.key);
});

// Initialize the display
resetCalculator();
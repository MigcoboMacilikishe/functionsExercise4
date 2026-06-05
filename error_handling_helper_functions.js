// TODO: Create a function that validates user input
function validateUserInput(input) {
    if (typeof input !== 'string') {
        throw new TypeError('Input must be a string');
    }
    if (input.trim() === '') {
        throw new Error('Input cannot be empty');
    }
}

// TODO: Create a function that demonstrates multiple error types
function demonstrateErrorTypes() {
    try {
        validateUserInput(123);
    } catch (error) {
        console.error('Caught error:', error.message);
    }

    try {
        validateUserInput('');
    } catch (error) {
        console.error('Caught error:', error.message);
    }
}

// TODO: Create a collection of helper functions for string manipulation
function trimString(str) {
    if (typeof str !== 'string') {
        throw new TypeError('Input must be a string');
    }
    return str.trim();
}

// TODO: Create helper functions for array operations
function removeDuplicates(arr) {
    if (!Array.isArray(arr)) {
        throw new TypeError('Input must be an array');
    }
    return [...new Set(arr)];
}
const screen = document.getElementById("screen");

// Add value to screen
function appendValue(value) {
    screen.value += value;
}

// Clear screen
function clearScreen() {
    screen.value = "";
}

// Delete last character
function deleteLast() {
    screen.value = screen.value.slice(0, -1);
}

// Calculate result
function calculateResult() {
    try {
        screen.value = eval(screen.value);
    } catch (error) {
        screen.value = "Error";
    }
}

document.addEventListener("keydown", (e) => {
    const key = e.key;

    // Numbers & operators
    if (
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "."
    ) {
        appendValue(key);
    }

    // Enter = calculate
    if (key === "Enter") {
        e.preventDefault();
        calculateResult();
    }

    // Backspace = delete last
    if (key === "Backspace") {
        deleteLast();
    }

    // Escape = clear
    if (key === "Escape") {
        clearScreen();
    }
});
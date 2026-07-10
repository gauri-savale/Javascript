// 3. EXTERNAL JAVASCRIPT

console.log("--- 3. External JS Loaded ---");

// Function to demonstrate console.trace()
function triggerTrace() {
    console.log("--- Demonstration of console.trace() ---");
    functionFirst();
}

function functionFirst() {
    functionSecond();
}

function functionSecond() {
    // This logs the exact path of function calls that led here
    console.trace("Trace log showing the execution path:");
}

// Simulating an environmental check that triggers an error
if (window.innerHeight < 200) {
    console.error("Error: Window height is too small for optimal viewing!");
} else {
    console.log("Environment Check: Window dimensions are acceptable.");
}

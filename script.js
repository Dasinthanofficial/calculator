function add(a, b) {
    return a + b;
}
function subtraction(a, b) {
    return a - b;
}
function multiply(a, b) {
    return a * b;
}
function divide(a, b) {
    return a / b;
}

function calculate(callback) {
    const fnumber = parseFloat(document.getElementById("num1").value);
    const snumber = parseFloat(document.getElementById("num2").value);
    const FinalResult = callback(fnumber, snumber);
    document.getElementById("final").innerHTML = "Your Result: " + FinalResult;
}

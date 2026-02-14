//calcultor programme
let display = document.querySelector("#display")
function appendToDisplay(input) {
    display.value += input;
}
function clearDisplay() {
    display.value = ""
}
function calc() {
    display.value = eval(display.value)
}
const form = document.getElementById("numberForm");
const input = document.getElementById("numberInput");
const result = document.getElementById("result");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const number = parseInt(input.value);

    if (isNaN(number)|| number < 0){
        result.textContent = "Enter valid number";
        result.style.color = "red";
        return;
    }

    if (number % 2 === 0){
        result.textContent = `Number ${number} is even.`;
        result.style.color = "green";
    } else {
        result.textContent = `Number ${number} is odd.`;
        result.style.color = "blue";
    }
});
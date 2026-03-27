const current = document.querySelector(".current");
const numbers = document.querySelectorAll(".number");
const operators = document.querySelectorAll(".operator");
const decimalBtn = document.querySelector(".decimal");
const clearBtn = document.querySelector("#clear-btn");

numbers.forEach((btn) => {
    btn.addEventListener("click", () => {
        current.textContent += btn.textContent;
    });
});

operators.forEach((btn) => {
    btn.addEventListener("click", () => {
        current.textContent += btn.textContent;
    });
});

decimalBtn.addEventListener("click", () => {
    current.textContent += decimalBtn.textContent;
});

clearBtn.addEventListener("click", () => {
    current.textContent = "";
});
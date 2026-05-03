"use strict";

const display = document.getElementById("display");
const expressionEl = document.getElementById("expression");
const buttons = document.querySelectorAll("button");

let currentInput = "";

function updateDisplay() {
  display.value = currentInput || "";
  if (!currentInput) display.placeholder = "0";
  expressionEl.textContent = currentInput;
}

function handleButton(val) {
  if (val === "AC") {
    currentInput = "";
    updateDisplay();
    return;
  }

  if (val === "DE") {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
    return;
  }

  if (val === "=") {
    if (!currentInput) return;
    let expr = currentInput
      .replace(/÷/g, "/")
      .replace(/×/g, "*")
      .replace(/−/g, "-");
    try {
      const result = eval(expr);
      currentInput = String(result);
      updateDisplay();
    } catch {
      display.value = "Error";
      currentInput = "";
    }
    return;
  }

  const isOp = /[\+\-×÷%]$/.test(currentInput);
  if (/[\+\-×÷%]/.test(val) && isOp) {
    currentInput = currentInput.slice(0, -1) + val;
  } else if (
    val.match(/[\d\.]/) ||
    val === "00" ||
    (val.match(/[\+\-×÷%]/) && !isOp)
  ) {
    currentInput += val;
  }

  updateDisplay();
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    handleButton(btn.innerText.trim());
  });
});

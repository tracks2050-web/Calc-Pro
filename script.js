const prevEl = document.getElementById("previous");
const curEl = document.getElementById("current");
const keys = document.querySelector(".keys");

let current = "0";
let previous = "";
let operator = null;
let justEvaluated = false;

function updateDisplay() {
  curEl.textContent = current;
  prevEl.textContent = previous && operator ? `${previous} ${operator}` : "";
}

function inputDigit(d) {
  if (justEvaluated) {
    current = "0";
    justEvaluated = false;
  }
  if (d === "." && current.includes(".")) return;
  if (current === "0" && d !== ".") current = d;
  else current += d;
  updateDisplay();
}

function clearAll() {
  current = "0";
  previous = "";
  operator = null;
  justEvaluated = false;
  updateDisplay();
}

function toggleNeg() {
  if (current === "0") return;
  current = current.startsWith("-") ? current.slice(1) : "-" + current;
  updateDisplay();
}

function percent() {
  current = String(parseFloat(current) / 100);
  updateDisplay();
}

function appendOperator(op) {
  if (operator && !justEvaluated) compute();
  previous = current;
  operator = op;
  current = "0";
  updateDisplay();
}

function compute() {
  if (!operator || !previous) return;
  const a = parseFloat(previous);
  const b = parseFloat(current);
  let res;
  switch (operator) {
    case "+": res = a + b; break;
    case "−": res = a - b; break;
    case "×": res = a * b; break;
    case "÷": res = b === 0 ? NaN : a / b; break;
  }
  current = isFinite(res) ? String(res) : "Error";
  previous = "";
  operator = null;
  justEvaluated = true;
  updateDisplay();
}

// Button clicks
keys.addEventListener("click", e => {
  if (!e.target.classList.contains("key")) return;
  if (e.target.dataset.num) return inputDigit(e.target.dataset.num);

  switch (e.target.dataset.action) {
    case "clear": return clearAll();
    case "neg": return toggleNeg();
    case "percent": return percent();
    case "op": return appendOperator(e.target.textContent.trim());
    case "equals": return compute();
  }
});

// Keyboard support
window.addEventListener("keydown", e => {
  if (/[0-9]/.test(e.key)) return inputDigit(e.key);
  if (e.key === ".") return inputDigit(".");
  if (e.key === "Enter" || e.key === "=") return compute();
  if (e.key === "Escape") return clearAll();
  if (["+","-","*","/"].includes(e.key)) {
    const map = { "+": "+", "-": "−", "*": "×", "/": "÷" };
    return appendOperator(map[e.key]);
  }
  if (e.key === "Backspace") {
    current = current.length > 1 ? current.slice(0, -1) : "0";
    updateDisplay();
  }
});

updateDisplay();
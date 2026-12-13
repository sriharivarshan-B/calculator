const display = document.getElementById("display");
const history = document.getElementById("history");
const symbols = { "*": "×", "/": "÷", "-": "−", "+": "+" };
let input = "";
let done = false; // true after "=" shows a result or an error
let error = "";

const pretty = text => text.replace(/(?<!e)[*/+-]/g, ch => symbols[ch]);

function show() {
  display.textContent = error || pretty(input) || "0";
}

// Multiplication and division are done before addition and subtraction.
function calculate(expression) {
  const negative = expression.startsWith("-");
  const tokens = expression.slice(negative ? 1 : 0).match(/(\d+\.?\d*|\.\d+)(e[+-]?\d+)?|[*\/+-]/g);
  const terms = [Number(tokens[0]) * (negative ? -1 : 1)];
  for (let i = 1; i < tokens.length; i += 2) {
    const op = tokens[i];
    const value = Number(tokens[i + 1]);
    if (op === "/" && value === 0) throw new Error("Cannot divide by zero");
    if (op === "*") terms.push(terms.pop() * value);
    else if (op === "/") terms.push(terms.pop() / value);
    else terms.push(op === "-" ? -value : value);
  }
  const result = terms.reduce((a, b) => a + b, 0);
  if (!Number.isFinite(result)) throw new Error("Number too large");
  return String(Number(result.toPrecision(12)));
}

function press(key) {
  if (key === "C" || error) {
    input = ""; error = ""; done = false; history.textContent = "";
    if (key === "C" || key === "DEL" || key === "=") return show();
  }
  if (key === "DEL") {
    input = done ? "" : input.slice(0, -1);
    done = false;
  } else if (key === "=") {
    if (!/[\d.]$/.test(input) || input.endsWith("-.")) return;
    try {
      const result = calculate(input);
      history.textContent = pretty(input) + " =";
      input = result;
    } catch (e) {
      history.textContent = pretty(input) + " =";
      error = e.message;
    }
    done = true;
  } else if ("+-*/".includes(key)) {
    if (input === "" || input === "-") {
      input = key === "-" ? "-" : "";
    } else {
      input = input.replace(/[*\/+-]$/, "") + key;
    }
    done = false;
  } else {
    if (done) { input = ""; history.textContent = ""; done = false; }
    const current = input.split(/[*\/+-]/).pop();
    if (key === ".") {
      if (current.includes(".")) return;
      input += current === "" ? "0." : ".";
    } else if (current === "0") {
      input = input.slice(0, -1) + key;
    } else {
      input += key;
    }
  }
  show();
}

document.querySelector(".keys").addEventListener("click", event => {
  const key = event.target.dataset.key;
  if (key) press(key);
});

document.addEventListener("keydown", event => {
  const map = { Enter: "=", Backspace: "DEL", Escape: "C" };
  const key = map[event.key] || event.key;
  if (/^([0-9.+\-*\/=]|DEL|C)$/.test(key)) {
    event.preventDefault();
    press(key);
  }
});

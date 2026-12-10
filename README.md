# Ex.06 Design of a Standard Calculator

Name : Krishna Prasath P

Register Number : 26017238

Department : Information Technology

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Create the project folder with index.html, style.css and script.js (static site, no Django needed).

### Step 2:
Build the calculator layout in HTML: screen, digit keys 0-9, decimal point, + - x / keys, C, DEL and =.

### Step 3:
Use CSS for attractive colours and a grid-based button layout.

### Step 4:
Write JavaScript for the operations, input handling, DEL/C and division by zero error.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM:

### index.html
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>JavaScript Calculator</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="calculator">
    <h1>Calculator</h1>
    <div class="screen">
      <div id="expression" class="expression"></div>
      <div id="result" class="result">0</div>
    </div>
    <div class="keys">
      <button class="clear" data-action="clear">C</button>
      <button class="clear" data-action="delete">DEL</button>
      <button class="op" data-value="/">&divide;</button>
      <button class="op" data-value="*">&times;</button>

      <button data-value="7">7</button>
      <button data-value="8">8</button>
      <button data-value="9">9</button>
      <button class="op" data-value="-">&minus;</button>

      <button data-value="4">4</button>
      <button data-value="5">5</button>
      <button data-value="6">6</button>
      <button class="op" data-value="+">+</button>

      <button data-value="1">1</button>
      <button data-value="2">2</button>
      <button data-value="3">3</button>
      <button class="equals" data-action="equals">=</button>

      <button class="zero" data-value="0">0</button>
      <button data-value=".">.</button>
    </div>
  </main>
  <footer>Designed by Krishna Prasath P (26017238)</footer>
  <script src="script.js"></script>
</body>
</html>
```

### style.css
```css
* { box-sizing: border-box; margin: 0; padding: 0; }
body { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; font-family: Arial, sans-serif; background: linear-gradient(135deg, #1e3c72, #2a5298); }
.calculator { width: 340px; max-width: 92vw; padding: 20px; background: #10172a; border-radius: 20px; box-shadow: 0 15px 35px rgba(0, 0, 0, 0.5); }
h1 { color: #fff; font-size: 20px; text-align: center; margin-bottom: 14px; }
.screen { background: #1c2541; border-radius: 12px; padding: 14px; margin-bottom: 16px; text-align: right; min-height: 96px; overflow: hidden; }
.expression { color: #8d99ae; font-size: 18px; min-height: 24px; word-break: break-all; }
.result { color: #fff; font-size: 38px; margin-top: 8px; word-break: break-all; }
.result.error { color: #ff6b6b; font-size: 24px; }
.keys { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
button { height: 60px; border: none; border-radius: 12px; font-size: 22px; color: #fff; background: #3a4a6b; cursor: pointer; transition: transform 0.1s, filter 0.2s; }
button:hover { filter: brightness(1.2); }
button:active { transform: scale(0.94); }
.op { background: #f59e0b; }
.clear { background: #ef4444; }
.equals { background: #22c55e; grid-row: span 2; height: auto; }
.zero { grid-column: span 2; }
footer { color: #dbe4ff; font-size: 14px; }
```

### script.js
```js
const exprEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
let expr = "";        // text typed so far, e.g. "12+3.5*2"
let justEvaluated = false;

const SYMBOL = { "*": "×", "/": "÷", "-": "−", "+": "+" };

function show(result, isError) {
  exprEl.textContent = expr.replace(/[*\/-]/g, (c) => SYMBOL[c]);
  resultEl.textContent = result;
  resultEl.classList.toggle("error", !!isError);
}

function isOp(ch) { return "+-*/".includes(ch); }

function addValue(v) {
  if (resultEl.classList.contains("error")) expr = "";
  if (justEvaluated && !isOp(v)) expr = "";
  justEvaluated = false;

  if (isOp(v)) {
    if (expr === "" && v !== "-") return;           // cannot start with + * /
    if (isOp(expr.slice(-1))) expr = expr.slice(0, -1); // replace previous operator
  } else if (v === ".") {
    const lastNumber = expr.split(/[+\-*/]/).pop();
    if (lastNumber.includes(".")) return;           // only one decimal point
    if (lastNumber === "") v = "0.";
  }
  expr += v;
  show(expr === "" ? "0" : expr.replace(/[*\/-]/g, (c) => SYMBOL[c]));
}

function deleteLast() {
  if (resultEl.classList.contains("error") || justEvaluated) { clearAll(); return; }
  expr = expr.slice(0, -1);
  show(expr === "" ? "0" : expr.replace(/[*\/-]/g, (c) => SYMBOL[c]));
}

function clearAll() {
  expr = "";
  justEvaluated = false;
  show("0");
}

// Evaluate without eval(): handles * and / before + and -
function calculate(text) {
  const tokens = text.match(/(\d+\.?\d*|\.\d+|[+\-*/])/g);
  const list = [];
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i] === "-" && (i === 0 || isOp(tokens[i - 1]))) {
      list.push(-parseFloat(tokens[++i]));          // unary minus
    } else if (isOp(tokens[i])) {
      list.push(tokens[i]);
    } else {
      list.push(parseFloat(tokens[i]));
    }
  }
  const stack = [list[0]];
  for (let i = 1; i < list.length; i += 2) {
    const op = list[i], n = list[i + 1];
    if (op === "*") stack.push(stack.pop() * n);
    else if (op === "/") {
      if (n === 0) throw new Error("Cannot divide by zero");
      stack.push(stack.pop() / n);
    } else stack.push(op, n);
  }
  let total = stack[0];
  for (let i = 1; i < stack.length; i += 2) {
    total = stack[i] === "+" ? total + stack[i + 1] : total - stack[i + 1];
  }
  return total;
}

function equals() {
  if (expr === "" ) return;
  if (isOp(expr.slice(-1))) expr = expr.slice(0, -1);
  try {
    const value = parseFloat(calculate(expr).toFixed(10));
    show(String(value));
    expr = String(value);
    justEvaluated = true;
    exprEl.textContent = exprEl.textContent + " =";
  } catch (err) {
    show(err.message, true);
    expr = "";
  }
}

document.querySelector(".keys").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.value) addValue(b.dataset.value);
  else if (b.dataset.action === "clear") clearAll();
  else if (b.dataset.action === "delete") deleteLast();
  else if (b.dataset.action === "equals") equals();
});

document.addEventListener("keydown", (e) => {
  if (/^[0-9.+\-*/]$/.test(e.key)) addValue(e.key);
  else if (e.key === "Enter" || e.key === "=") { e.preventDefault(); equals(); }
  else if (e.key === "Backspace") deleteLast();
  else if (e.key === "Escape" || e.key.toLowerCase() === "c") clearAll();
});
```
## WEBSITE URL :

https://webcalculator.wasmer.app/

## OUTPUT:

<img width="1917" height="951" alt="image" src="https://github.com/user-attachments/assets/24cfabe2-cb95-4d3d-ba48-d3f9aa88be79" />

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.

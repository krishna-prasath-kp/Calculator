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

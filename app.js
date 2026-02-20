const display = document.getElementById("display");
const history = document.getElementById("history");
const modeLabel = document.getElementById("mode");

let isDegree = true;

/* -------- BUTTON INPUT -------- */

document.querySelectorAll("button[data-value]").forEach(btn => {
    btn.onclick = () => addValue(btn.dataset.value);
});

function addValue(val) {
    if (val === "pi") val = Math.PI;
    if (val === "e") val = Math.E;
    display.value += val;
}

/* -------- CLEAR / DELETE -------- */

document.getElementById("clear").onclick = () => display.value = "";
document.getElementById("delete").onclick = () => display.value = display.value.slice(0, -1);

/* -------- MODE TOGGLE -------- */

document.getElementById("modeToggle").onclick = () => {
    isDegree = !isDegree;
    modeLabel.textContent = isDegree ? "DEG" : "RAD";
};

/* -------- FACTORIAL -------- */

function factorial(n) {
    if (n < 0) return NaN;
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
}

/* -------- EVALUATE -------- */

document.getElementById("equals").onclick = calculate;

function calculate() {
    try {
        let expr = display.value
            .replace(/sin\(/g, `Math.sin(${isDegree ? 'Math.PI/180*' : ''}`)
            .replace(/cos\(/g, `Math.cos(${isDegree ? 'Math.PI/180*' : ''}`)
            .replace(/tan\(/g, `Math.tan(${isDegree ? 'Math.PI/180*' : ''}`)
            .replace(/log\(/g, "Math.log10(")
            .replace(/ln\(/g, "Math.log(")
            .replace(/sqrt\(/g, "Math.sqrt(")
            .replace(/\^/g, "**")
            .replace(/(\d+)!/g, (m, n) => factorial(Number(n)));

        const result = eval(expr);
        history.textContent = display.value + " =";
        display.value = result;
    }
    catch {
        display.value = "Error";
    }
}

/* -------- KEYBOARD SUPPORT -------- */

document.addEventListener("keydown", e => {
    const k = e.key;

    if ("0123456789+-*/().".includes(k))
        display.value += k;

    if (k === "Enter") calculate();
    if (k === "Backspace") display.value = display.value.slice(0, -1);
    if (k === "Escape") display.value = "";
});
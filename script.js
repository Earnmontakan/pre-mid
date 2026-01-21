// script.js
let display = "0";
let operand1 = null;
let operand2 = null;
let operator = null;
let history = []; // [cite: 191-195]

// เชื่อมโยงปุ่มกับฟังก์ชัน [cite: 487-501]
document
  .getElementById("btn-0")
  .addEventListener("click", () => appendDigit(0));
document
  .getElementById("btn-1")
  .addEventListener("click", () => appendDigit(1));
// ... ทำซ้ำจนถึง btn-9
document
  .getElementById("btn-add")
  .addEventListener("click", () => selectOperator("+"));
document
  .getElementById("btn-subtract")
  .addEventListener("click", () => selectOperator("-"));
document
  .getElementById("btn-multiply")
  .addEventListener("click", () => selectOperator("×"));
document
  .getElementById("btn-divide")
  .addEventListener("click", () => selectOperator("÷"));
document.getElementById("btn-decimal").addEventListener("click", appendDecimal);
document.getElementById("btn-equals").addEventListener("click", calculate);
document.getElementById("btn-clear").addEventListener("click", clearAll);
// เพิ่มตัวเลขลงหน้าจอ [cite: 419]
function appendDigit(digit) {
  if (display === "0" && digit === 0) return; // แก้ Bug #1: ไม่ให้มี 0 นำหน้าหลายตัว [cite: 503-504]
  if (display === "0") {
    display = String(digit);
  } else {
    display += String(digit);
  }
  updateDisplay();
}

// เพิ่มจุดทศนิยม [cite: 427]
function appendDecimal() {
  if (!display.includes(".")) {
    display += ".";
    updateDisplay();
  }
}

// เลือกตัวดำเนินการ [cite: 433]
function selectOperator(op) {
  if (operand1 === null) {
    operand1 = Number(display);
  } else {
    calculate(); // ถ้ามีค่าเดิมอยู่แล้วให้คำนวณก่อน [cite: 137]
  }
  operator = op;
  display = ""; // แก้ Bug #2: Reset display เป็นค่าว่างเพื่อรอเลขถัดไป [cite: 505-506]
}
// คำนวณผลลัพธ์ [cite: 442]
function calculate() {
  if (operand1 === null || operator === null || display === "") return;
  operand2 = Number(display);

  // แก้ Bug #3: ป้องกันการหารด้วยศูนย์ [cite: 507-508]
  if (operator === "÷" && operand2 === 0) {
    alert("Cannot divide by zero!");
    clearAll();
    return;
  }

  let result;
  switch (operator) {
    case "+":
      result = operand1 + operand2;
      break;
    case "-":
      result = operand1 - operand2;
      break;
    case "×":
      result = operand1 * operand2;
      break;
    case "÷":
      result = operand1 / operand2;
      break;
  }

  // บันทึกประวัติ (ล่าสุดขึ้นก่อน) [cite: 463, 180]
  history.push(`${operand1} ${operator} ${operand2} = ${result}`);
  display = String(result);
  operand1 = null;
  operator = null;
  updateDisplay();
  updateHistoryDisplay();
}

// ล้างค่าทั้งหมด [cite: 471]
function clearAll() {
  display = "0";
  operand1 = null;
  operand2 = null;
  operator = null;
  updateDisplay();
}

function updateDisplay() {
  document.getElementById("display").textContent = display || "0";
}

function updateHistoryDisplay() {
  const historyList = document.getElementById("history-list");
  historyList.innerHTML = history
    .slice() // copy array ก่อน reverse เพื่อไม่ให้กระทบค่าเดิม
    .reverse() // [cite: 482]
    .map((item) => `<p>• ${item}</p>`)
    .join("");
}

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

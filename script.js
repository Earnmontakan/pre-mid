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

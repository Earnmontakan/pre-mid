// 1. กำหนดตัวแปร Global ตามโจทย์ [cite: 191-195, 414-418]
let display = "0";
let operand1 = null;
let operand2 = null;
let operator = null;
let history = [];

// ฟังก์ชันอัปเดตหน้าจอ (สำคัญ: ต้องเรียกใช้ทุกครั้งที่ตัวแปร display เปลี่ยนค่า) [cite: 478-479]
function updateDisplay() {
  const displayElement = document.getElementById("display");
  // หาก display เป็นค่าว่าง (หลังกด operator) ให้แสดงเลข 0 เพื่อไม่ให้หน้าจอว่างเปล่า
  displayElement.textContent = display || "0";
}

// 2. ฟังก์ชันเพิ่มตัวเลข (แก้ไข Bug #1: ป้องกันเลข 0 นำหน้าหลายตัว) [cite: 257-267, 503-504]
function appendDigit(digit) {
  if (display === "0" && digit === 0) return; // ถ้าเป็น 0 อยู่แล้ว กด 0 ซ้ำไม่ได้

  if (display === "0") {
    display = String(digit);
  } else {
    display += String(digit);
  }
  updateDisplay();
}

// 3. ฟังก์ชันจุดทศนิยม (ป้องกันการใส่จุดซ้ำ) [cite: 145-150, 427-432]
function appendDecimal() {
  if (!display.includes(".")) {
    display += ".";
    updateDisplay();
  }
}

// 4. ฟังก์ชันเลือกเครื่องหมาย (แก้ไข Bug #2: Reset display เป็นค่าว่างเพื่อรอเลขตัวถัดไป) [cite: 269-273, 505-506]
function selectOperator(op) {
  if (operand1 !== null && display !== "") {
    // หากมีการกดเครื่องหมายต่อเนื่อง เช่น 5 + 3 + ให้คำนวณชุดแรกก่อน [cite: 136-140, 433-441]
    calculate();
  }

  operand1 = Number(display);
  operator = op;
  display = ""; // ล้างหน้าจอเพื่อรอรับตัวเลขที่สอง
  updateDisplay(); // อัปเดตเพื่อให้หน้าจอแสดงเลข 0 หรือว่างตามเงื่อนไข
}

// 5. ฟังก์ชันคำนวณผลลัพธ์ (แก้ไข Bug #3: ตรวจสอบการหารด้วยศูนย์) [cite: 275-297, 442-470, 507-508]
function calculate() {
  if (operand1 === null || operator === null || display === "") return;

  operand2 = Number(display);

  // เช็คเงื่อนไขห้ามหารด้วยศูนย์ [cite: 162-163, 277-281]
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

  // บันทึกประวัติการคำนวณ [cite: 164, 463]
  history.push(`${operand1} ${operator} ${operand2} = ${result}`);

  display = String(result);
  operand1 = null;
  operator = null;

  updateDisplay();
  updateHistoryDisplay();
}

// 6. ฟังก์ชันล้างค่าทั้งหมด (Reset) [cite: 168-175, 471-477]
function clearAll() {
  display = "0";
  operand1 = null;
  operand2 = null;
  operator = null;
  updateDisplay();
}

// 7. ฟังก์ชันแสดงประวัติ (รายการล่าสุดอยู่บนสุด) [cite: 178-189, 480-485]
function updateHistoryDisplay() {
  const historyList = document.getElementById("history-list");
  historyList.innerHTML = history
    .slice() // คัดลอก array
    .reverse() // กลับด้านเพื่อให้รายการใหม่ขึ้นก่อน
    .map((item) => `<p>• ${item}</p>`)
    .join("");
}

// 8. การผูกเหตุการณ์ (Event Listeners) กับปุ่มต่างๆ [cite: 196-218, 486-501]
// ตัวเลข 0-9
for (let i = 0; i <= 9; i++) {
  document
    .getElementById(`btn-${i}`)
    .addEventListener("click", () => appendDigit(i));
}

// เครื่องหมายและปุ่มควบคุม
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

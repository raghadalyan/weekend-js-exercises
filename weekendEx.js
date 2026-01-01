// ==============================
// Ex1.1 – Yes or No
// ==============================
// If the value is true → return "Yes"
// If the value is false → return "No"
function boolToWord(bool) {
  return bool ? "Yes" : "No";
}

// ==============================
// Ex2.1 – Sum of lowest numbers
// ==============================
// Sort the array from smallest to biggest
// Then add the first two numbers
function sumTwoSmallestNumbers(numbers) {
  numbers.sort((a, b) => a - b);
  return numbers[0] + numbers[1];
}

// ==============================
// Ex2.2 – One and Zero (Binary)
// ==============================
// Join the array to a string (like "1011")
// Convert the binary string to a decimal number
function binaryArrayToNumber(arr) {
  return parseInt(arr.join(""), 2);
}

// ==============================
// Ex2.3 – Find the Next Perfect Square
// ==============================
// Check if the number has an integer square root
// If yes → return the next square
// If not → return -1
function findNextSquare(n) {
  const root = Math.sqrt(n);
  if (!Number.isInteger(root)) return -1;
  return (root + 1) ** 2;
}

// ==============================
// Ex2.4 – Unique
// ==============================
// Find the number that appears only once in the array
function findUniq(arr) {
  return arr.find(num => arr.indexOf(num) === arr.lastIndexOf(num));
}

// ==============================
// Ex2.5 – Summation
// ==============================
// Calculate the sum from 1 to num
function summation(num) {
  return (num * (num + 1)) / 2;
}

// ==============================
// Ex2.6 – Years and Centuries
// ==============================
// Divide the year by 100 and round up
// This gives the correct century
function centuryFromYear(year) {
  return Math.ceil(year / 100);
}

// ==============================
// Ex2.7 – Basic Math
// ==============================
// Perform the operation based on the given operator
function basicOp(operation, value1, value2) {
  switch (operation) {
    case '+': return value1 + value2;
    case '-': return value1 - value2;
    case '*': return value1 * value2;
    case '/': return value1 / value2;
  }
}

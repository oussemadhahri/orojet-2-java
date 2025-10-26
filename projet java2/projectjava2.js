// ===== String Manipulation =====
function reverseString(str) {
  return str.split('').reverse().join('');
}

function countCharacters(str) {
  return str.length;
}

function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

// ===== Array Functions =====
function findMax(arr) {
  return Math.max(...arr);
}

function findMin(arr) {
  return Math.min(...arr);
}

function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

function filterArray(arr, conditionFn) {
  return arr.filter(conditionFn);
}

// ===== Mathematical Functions =====
function factorial(n) {
  if (n < 0) return undefined;
  if (n === 0) return 1;
  return n * factorial(n - 1);
}

function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function fibonacci(n) {
  const sequence = [0, 1];
  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence.slice(0, n);
}

// ===== Run All & Display Results =====
function runAll() {
  // String Tests
  const s1 = "hello";
  const s2 = "welcome to javascript foundations";
  const stringResults = `
Reverse of "${s1}" → ${reverseString(s1)}
Character count of "JavaScript" → ${countCharacters("JavaScript")}
Capitalize words: "${s2}" → ${capitalizeWords(s2)}
`;
  document.getElementById("stringOutput").textContent = stringResults;

  // Array Tests
  const nums = [10, 5, 8, 22, 3];
  const arrResults = `
Array: [${nums}]
Max: ${findMax(nums)}
Min: ${findMin(nums)}
Sum: ${sumArray(nums)}
Filter > 8 → [${filterArray(nums, n => n > 8)}]
`;
  document.getElementById("arrayOutput").textContent = arrResults;

  // Math Tests
  const mathResults = `
Factorial(5) → ${factorial(5)}
Is 11 Prime? → ${isPrime(11)}
Fibonacci(7) → [${fibonacci(7)}]
`;
  document.getElementById("mathOutput").textContent = mathResults;
}
function reverseString(str) {
  return str.split("").reverse().join("");
}

function countCharacters(str) {
  return str.length;
}

function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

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

function factorial(n) {
  if (n < 0) return "Factorial not defined for negative numbers";
  if (n === 0 || n === 1) return 1;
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
  if (n <= 0) return [];
  if (n === 1) return [0];
  let seq = [0, 1];
  while (seq.length < n) {
    seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
  }
  return seq;
}

console.log("Reverse String:", reverseString("hello"));
console.log("Count Characters:", countCharacters("hello"));
console.log("Capitalize Words:", capitalizeWords("hello world from js"));

let numbers = [3, 7, 2, 9, 4];
console.log("Find Max:", findMax(numbers));
console.log("Find Min:", findMin(numbers));
console.log("Sum Array:", sumArray(numbers));
console.log("Filter Array (odd numbers):", filterArray(numbers, n => n % 2 !== 0));

console.log("Factorial of 5:", factorial(5));
console.log("Is 7 Prime?:", isPrime(7));
console.log("Fibonacci (10 terms):", fibonacci(10));

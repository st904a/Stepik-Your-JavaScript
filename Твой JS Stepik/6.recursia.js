"use strict";
function sumOfDigits(num) {
  if (num === 0) {
    return 0;
  }
  const lastDigit = num % 10;
  const reduceNumber = Math.floor(num / 10);
  return lastDigit + sumOfDigits(reduceNumber);
  //или сокращенная запись: return num % 10 + sumOfDigits(Math.floor(num / 10));
}

console.log(sumOfDigits(883));

// 6.17 Именованное функциональное выражение - NFE
let factorial = function factorFn (n) {
  if (n <= 1) {
    return 1;
  }
  return n * factorFn(n - 1);
};

const myFactorialFn = factorial; 
factorial = "Я уже не функция";

// console.log(factorial(5));
console.log(myFactorialFn(5))
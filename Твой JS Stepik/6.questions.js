"use strict";
function fullName(first, last) {
  const formatFirstName =
    first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();
  const formatLastName =
    last.charAt(0).toUpperCase() + last.slice(1).toLowerCase();
  return `${formatFirstName} ${formatLastName}`;
}
console.log(fullName("павеЛ", "тАРаСоВ"));

/**
 * Сравнивает 2 числа (a > b) +, (a < b) -, a === b 0.
 * @param {number} a - Первое число.
 * @param {number} b - Второе число.
 */
const compare = (a, b) => a - b;

console.log(compare(10, 5));
console.log(compare(0, 5));
console.log(compare(10, 10));

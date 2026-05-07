// "use strict";
// 7. Массивы
// 7.1 Введение в массивы
const userNamesAndYears = ["Иван", 1991, "Пётр", 1980, "Вадим", 1966];
console.log(userNamesAndYears); // [ 'Иван', 1991, 'Пётр', 1980, 'Вадим', 1966 ]
console.log(userNamesAndYears.length); // 6
// 7.2 Получение значений из массива
const cars = ["Kamaz", "Belaz", "MAZ", "Dongfeng", "BYD"];
console.log(cars);
console.log(cars[4]); // BYD
console.log(cars[10]); // undefined
console.log(cars[-1]); // undefined
console.log(cars[cars.length - 1]); // BYD
console.log(cars.at(-2)); // Dongfeng
console.log(cars.at(1)); // Belaz
cars[5] = "VOLAT";
console.log(cars); // [ 'Kamaz', 'Belaz', 'MAZ', 'Dongfeng', 'BYD', 'VOLAT' ]
cars[0] = "BelGee";
console.log(cars); // [ 'BelGee', 'Belaz', 'MAZ', 'Dongfeng', 'BYD', 'VOLAT' ]
cars[8] = "Amkador";
console.log(cars); /* [
  'BelGee',
  'Belaz',
  'MAZ',
  'Dongfeng',
  'BYD',
  'VOLAT',
  <2 empty items>,
  'Amkador'
*/
cars[cars.length] = "VOYAH";
console.log(cars); /*[
  'BelGee',
  'Belaz',
  'MAZ',
  'Dongfeng',
  'BYD',
  'VOLAT',
  <2 empty items>,
  'Amkador',
  'VOYAH'
]*/

const num = 236;
if ((num % 2 === 0 && num / 100 < 1) || (num % 2 !== 0 && num / 100 > 1)) {
  console.log("YES");
} else console.log("NO");

const year = 1900;
if ((year % 100 !== 0 && year % 4 === 0) || year % 400 === 0) {
  console.log("YES");
} else console.log("NO");

// Получаем предпоследнее значение или null если его нет
const arr1 = [1, 34, 78];
console.log(arr1.at(-2) ?? null);

// 7.3 Простые методы массива
const foodItems = ["молоко", "масло", "батон"];
console.log(foodItems); // [ 'молоко', 'масло', 'батон' ]
foodItems.push("сметана", "10 яиц");
// .push()
console.log(foodItems.push()); // 5 вернет длину массива
console.log(foodItems); // [ 'молоко', 'масло', 'батон', 'сметана', '10 яиц' ]
// .unshift()
foodItems.unshift("колбаса", "картофель");
console.log(foodItems.unshift()); // 7
console.log(foodItems);
// .pop()
console.log(`Последний добавленный продукт в корзину: ${foodItems.pop()}.`);
// Последний добавленный продукт в корзину: 10 яиц.
console.log(foodItems);
// [ 'колбаса', 'картофель', 'молоко', 'масло', 'батон', 'сметана' ]

// .shift()
console.log(
  `Первым добавленным продуктом в корзине была: ${foodItems.shift()}.`,
);
// Первым добавленным продуктом в корзине была: колбаса.
console.log(foodItems);
// [ 'картофель', 'молоко', 'масло', 'батон', 'сметана' ]

// .splice()
console.log(foodItems); //[ 'картофель', 'молоко', 'масло', 'батон', 'сметана' ]
// Удалим масло и батон
console.log(foodItems.splice(2, 2)); // вернёт массив [ 'масло', 'батон' ]
console.log(foodItems); // [ 'картофель', 'молоко', 'сметана' ]
// Ничего не удалим:
console.log(foodItems.splice(1, 0)); // вернет пустой массив [], старый не изменится

console.log(foodItems.splice(1)); // удалит и вернёт массив начиная с индекса 1 [ 'молоко', 'сметана' ]
console.log(foodItems); // все, что осталось [ 'картофель' ]

foodItems.splice(-3, 0, "растительное масло", "соль");
console.log(foodItems); // [ 'растительное масло', 'соль', 'картофель' ]

foodItems.splice(5, 0, "молоко", "сметана");
console.log(foodItems); // [ 'растительное масло', 'соль', 'картофель', 'молоко', 'сметана' ]

console.log(foodItems.splice(3, 1, "мороженное", "шоколад")); // [ 'молоко' ]

console.log(foodItems);
// [ 'растительное масло', 'соль', 'картофель', 'мороженное', 'шоколад', 'сметана' ]
const newFoodItems = foodItems.toSpliced(0, 3, "молоко");
console.log(newFoodItems); // [ 'молоко', 'мороженное', 'шоколад', 'сметана' ]

delete newFoodItems[2];
console.log(newFoodItems); // [ 'молоко', 'мороженное', <1 empty item>, 'сметана' ]

const arr2 = [5, 99, -2, 41, 76, 22, 85];
arr2.shift();
arr2.push(50, 15);
arr2.splice(arr2.splice(1, 1)[0]);
arr2.splice(5);
console.log(arr2); // [ 99, 41, 76, 22, 85 ]

// 7.4 Неверное использование массива

const flowers = ["роза", "тюльпан", "гвоздика"];
flowers[8] = "пион";
console.log(flowers); // [ 'роза', 'тюльпан', 'гвоздика', <5 empty items>, 'пион' ]

console.log(flowers.length); // 9
flowers["ASTRA"] = "астра";
console.log(flowers); // ['роза', 'тюльпан', 'гвоздика', <5 empty items>, 'пион', ASTRA: 'астра']
console.log(flowers.length); // 9

// Достаем значение из двумерного массива

function getValueFromArray(arr, i, j) {
  if (i < 0 || i >= arr.length || j < 0 || j >= arr[i].length) {
    return "Указанные индексы выходят за границы массива.";
  } else return arr[i][j];
}

let arr = [[], [5]];
let i = 0;
let j = 0;

console.log(getValueFromArray(arr, i, j));

// 7.5 Многомерные массивы
const arr5 = [
  [23, 45, 67],
  [11, 44, 66, 88],
];
console.log(arr5); // [ [ 23, 45, 67 ], [ 11, 44, 66, 88 ] ]

const firstArr = arr5[0];
const secondArr = arr5[1];
console.log(firstArr); // [ 23, 45, 67 ]
console.log(secondArr); // [ 11, 44, 66, 88 ]
console.log(secondArr[2]); // 66
console.log(arr5[1][2]); // 66

const lotoNumbers1 = [22, 26, 8, 4, 30];
let lotoNumbers = Array(5, 16, 18, 14, 13);
console.log(lotoNumbers); // [ 5, 16, 18, 14, 13 ]
console.log(new Array(5)); // [ <5 empty items> ]

const arr4 = [11, 22, 33];
console.log(arr4);
arr4.pop();
console.log(arr4);
arr4.pop();
console.log(arr4);

const arr6 = [23, 45, 34];
console.log(`Наш массив ${arr6}`);
// Наш массив 23,45,34
console.log("Наш массив", arr6);
// Вывод: Наш массив [23, 45, 34]
console.log(33 == [33]); // true
console.log("7,8" == [7, 8]);

// 7.8 ... rest - Остаточные параметры
function fn(arr) {
  console.log(arr);
}
fn([2, 15, 43, 10]);

function fn() {
  console.log(arguments);
  console.log(arguments[0]);
}
fn(6, 1, 3, 18);

function printAll(a, b, ...rest) {
  console.log(a, b, rest);
}
printAll(1, 2, 3, 4, 5); // 1 2 [ 3, 4, 5 ]

// ... spread синтаксис

function printAll(a, b, c, ...rest) {
  console.log(a, b, c, rest);
}
const allNums = [1966, 6, 10, 1972, 20, 8,];
printAll(allNums);  
// [ 1966, 6, 10, 1972, 20, 8 ] undefined []
printAll(...allNums); 
// 1966 6 10 [ 1972, 20, 8 ] 
console.log(Math.max(allNums)); // NaN
console.log(Math.max(...allNums)); // 1972
console.log(Math.min(...allNums)); // 6

const arr7 = [1966, 6, 10,];
const arr8 = [1972, 20, 8,];
console.log([...arr7, ...arr8]); // [ 1966, 6, 10, 1972, 20, 8 ]
console.log([...arr8, ...arr7]); // [ 1972, 20, 8, 1966, 6, 10 ]

const original = [1, 2, 3];
const copy = [...original]; // [1, 2, 3]
copy.push(6)
console.log(original) // [ 1, 2, 3 ]
console.log(copy) // [ 1, 2, 3, 6 ]

const original1 = [1, 2, [3, 4]];
const copy1 = [...original1];
copy1[2][0] = 66;
console.log(original1) // [ 1, 2, [ 66, 4 ] ]
console.log(copy1) // [ 1, 2, [ 66, 4 ] ]

const str = "original";
const chars = [...str]; 
console.log(chars); // ['o', 'r', 'i','g', 'i', 'n','a', 'l']

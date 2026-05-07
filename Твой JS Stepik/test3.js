"use strict";
// 3.2 Оператор typeof и его нюансы
const numb = 1;
console.log(typeof numb); // "number"
const not_num = "1";
console.log(typeof not_num); // "string"
const not_null = null;
console.log(typeof not_null); // "object" , а должно быть <span>"null"</span>
const data = function () {};
console.log(typeof data); // "function", а должно быть <span>"object"</object></span>

console.log(typeof -50n); // "bigint"
console.log(typeof false); // "boolean"

// 3.3 Number - числовой тип данных
let million = 1000000;
console.log(million); // 1000000
million = 1_000_000;
console.log(million); // 1000000
million = 1e6;
console.log(million); // 1000000
let microSec = 1e-6;
console.log(microSec); //0.000001
let mic = 1e-7;
console.log(mic); // 1e-7
console.log(0xab16); // 43798
console.log(0b1111); // 15
console.log(0o256); // 174
console.log(9.5); // 9.5
console.log(-0); // -0

const num = 100;
console.log(num);
// 3.4 Infinity, NaN и превращение числа в строку
console.log(1e1000); // infinity так как очень большое число
console.log(50 / 0); // infinity
console.log(-50 / 0); // -infinity

const num1 = 50 / 2;
console.log(Number.isFinite(num1)); // true
const num2 = 50 / 0;
console.log(Number.isFinite(num2)); // false

const num3 = 10 / "hello";
console.log(num3); // NaN
console.log(typeof NaN); // number
console.log(NaN == NaN); // false

console.log(Number.isNaN(num3)); // true

const num4 = 52; // Число
console.log(num4);
console.log(num4.toString()); // 52 но уже строка
console.log(num4.toString(2)); // 110100
console.log(num4.toString(8)); // 64
console.log(num4.toString(16)); // 34
console.log(num4.toString(10)); // 52 по умолчанию
console.log(num4 + ""); // 52 но уже строка

console.log((52).toString()); // 52
console.log((52.5).toString()); // 52.5

//3.5 Превращение строки в число
let str = "-52.86";
console.log(str); // "52.86"
console.log(+str); // 52.86
console.log(Number(str)); // 52.86
str = "  52.67  ";
console.log(+str); // 52.67
str = " 54. 8 ";
console.log(+str); // Nan
str = " 0xFF43";
console.log(+str); // 65347
str = " 0b1111 ";
console.log(+str); // 15
str = " 0o34"; // 28
console.log(+str);
str = "  23.8v56";
console.log(Number.parseInt(str)); // 23
console.log(Number.parseFloat(str)); // 23.8
str = "-892.123124";
console.log(Number.parseFloat(str)); // -892.123124

let num5 = Number.parseInt(str);
console.log(num5); // -892
let n = Number.parseInt("10 или 20", 10);
console.log(n); // 10
n = Number.parseInt("10 или 20", 16);
console.log(n); // 16
n = Number.parseInt("10 или 20", 8);
console.log(n); // 8
n = Number.parseInt("10 или 20", 2);
console.log(n); // 2
let a = "1";
let b = 1;
let c = a + b;
let d = b + a;
console.log(c);
console.log(d);
// 3.6 Неточность вычислений
console.log(2 ** 53 - 1); // 9007199254740991
console.log(Number.MAX_SAFE_INTEGER); // 9007199254740991
console.log(Number.MAX_VALUE); // 1.7976931348623157e+308
console.log(Number.MIN_VALUE); // 5e-324
console.log(Number.MIN_SAFE_INTEGER); // -9007199254740991
console.log(2 ** 53 - 1);
console.log(0.1 + 0.2); // 0.30000000000000004
// 0.1 + 0.2 != 0.3
console.log(2 ** 53 - 1); // 9007199254740991
console.log(2 ** 53); // 9007199254740992
console.log(2 ** 53 + 1); // 9007199254740992
console.log(2 ** 53 + 2); // 9007199254740994
// 3.7 Округление чисел
let num6 = 23.2456;
let num7 = 23.8143;
console.log(Math.round(num6)); // 23
console.log(Math.round(num7)); // 24

console.log(Math.floor(num6)); // 23
console.log(Math.floor(num7)); // 23

console.log(Math.ceil(num6)); // 24
console.log(Math.ceil(num7)); // 24

console.log(Math.floor(num7)); // 23
console.log(Math.trunc(num7)); // 23

console.log(Math.floor(-num7)); // -24
console.log(Math.trunc(-num7)); // -23

console.log(Math.round(num6 * 100) / 100); // 23.25
console.log(Math.round(num7 * 100) / 100); // 23.81
console.log(num6.toFixed(3)); // 23.246
console.log(num7.toFixed(2)); // 23.81

// 3.8 Минимальное, максимальное и случайное значения
console.log(Math.min(4, 5, -6, 0)); // -6
console.log(Math.max(4, 5, -6, 0)); // 5
console.log(Math.random()); // 0.9462529561307147
console.log(Math.trunc(Math.random() * 10)); // 0 ... 9
const min = -50;
const max = 50;
console.log(Math.floor(Math.random() * (max - min) + min)); // от - 50 до 50
console.log(Math.floor(Math.random() * (max - min + 1) + min)); // то -50 до 50 включительно

// 3.9 String - строки
console.log("Здравствуй друг."); // Здравствуй друг.
console.log("Здравствуй друг."); // Здравствуй друг.
console.log(`Здравствуй друг.`); // Здравствуй друг.
const count = 25;
console.log("Трачу на еду " + count + " рублей в день."); // Трачу на еду 25 рублей в день.
console.log(`Трачу на еду ${count} рублей в день.`); // Трачу на еду 25 рублей в день.
console.log(`Строка с
переносами.`);
console.log("Строка с\nпереносами.");
console.log("Её звали 'Никита'."); // Её звали 'Никита'.
console.log('Её звали "Никита".'); // Её звали "Никита".
console.log('\tЕё звали "Никита".'); //	    Её звали "Никита".
// console.log("Её звали /"Никита/".'); // Её звали "Никита".
const price = 500;
console.log(`Цена товара ${price} руб.`); // Цена товара 500 руб.
const completedTasks = 4;
const pendingTasks = 3;
console.log(
  `Всего задач ${
    completedTasks + pendingTasks
  }, завершенных ${completedTasks}, незаконченных ${pendingTasks}.`
); // Всего задач 7, завершенных 4, незаконченных 3.

// 3.10 Углубление в строки
const num8 = 25.25; // number
console.log(num8.toString()); // преобразование в строку
console.log(String(num)); // С помощью функции
console.log(Number(num)); // Опять число

let stroka = "Привет дружок, как дела?";
console.log(stroka.length); // Длина строки 24
// Извлечение символа из строки
console.log(stroka[0]); // П
console.log(stroka.at(1)); // p
console.log(stroka.charAt(2)); // и
// Последний символ и индекс за диапазоном
console.log(stroka.at(50)); // undefined
console.log(stroka.at(-1)); // ?
console.log(stroka[stroka.length - 1]); // ?

// stroka[0] = 1; вызовет ошибку
console.log(stroka + "??"); // Привет дружок, как дела???
// Методы строк .toLocateLowerCase(), .toLowerCase(),
console.log(stroka.toLocaleLowerCase()); // привет дружок, как дела?
console.log(stroka.toLocaleUpperCase()); // ПРИВЕТ ДРУЖОК, КАК ДЕЛА?

stroka = "  ha ";
console.log(stroka.trim().repeat(3)); // hahaha
// Очистить строку от пробелов и вывести ее длину
stroka = "  Привет, мой друг. ";
console.log(stroka.trim().length);

// 3.11 BigInt - большие целые числа
console.log(Number.MAX_SAFE_INTEGER); // 9007199254740991
console.log(Number.MIN_SAFE_INTEGER); // -9007199254740991

const num9 = 12345678990987654321n;
console.log(num9); // 12345678990987654321n
console.log(num9 * 345678n); // 4267629622246630370374638n

// console.log(num9 * 50); // TypeError: Cannot mix BigInt and other types, use explicit conversions
console.log(50 + "50"); // 5050

console.log(Number(num9) * 50); // 617283949549382800000
console.log(num9 * BigInt(50)); // 617283949549382716050n

console.log(15n / 4n); // 3n

// 3.12 Boolean - булев тип данных
const greaterThen = 5 > 3;
console.log(greaterThen); // true

console.log(10, Boolean(10)); //10 true
console.log(0, Boolean(0)); //0 false

console.log(55n, Boolean(55n)); // 55n true
console.log("false", Boolean("false")); // false true

console.log("", Boolean("")); //  false
console.log(NaN, Boolean(NaN)); //Nan false
console.log(null, Boolean(null)); //null  false
console.log(undefined, Boolean(undefined)); //undefined false
console.log(Boolean(11 < 8)); // false

// 3.13 Symbol - символ
const sym1 = Symbol("hello");
console.log(sym1); // Symbol(hello)

const sym2 = Symbol("hello");
console.log(sym2); // Symbol(hello)

console.log(sym1 == sym2); // false
console.log(sym1 === sym2); // false

// 3.14 null и undefined
let a1;
console.log(a1); // undefined

//const a2;
//console.log(a2); // SyntaxError: Missing initializer in const declaration

let a3 = null;
console.log(a3); // null

// 3.15 Object - объекты
const user = {
  userName: "Vadim",
  job: "engeneer",
  age: 59,
  learn: "Python, JS",
};

console.log(user); // { userName: 'Vadim', job: 'engeneer', age: 59, learn: 'Python, JS' }

// 3.16 Autoboxing
const num10 = 23.487;
console.log(num10.toFixed(1)); // 23.5
console.log("  abracadabra  ".trim()); // abracadabra

let data1 = null;
// console.log(data1.trim()); // TypeError: Cannot read properties of null (reading 'trim')

let data2;
// console.log(data2.trim()); // TypeError: Cannot read properties of undefined (reading 'trim')

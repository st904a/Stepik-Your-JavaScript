"use strict";
// 1. 10 Инструкции
console.log(100);
console.log("То что отобразится в консоли");
//alert("Привет!!!");
//confirm("Согласны?");
//prompt("Введите число: ");

// Переменные
//2.1 Создание переменных
let number;
console.log(number); // undefined

number = 5;
console.log(number); // 5

let number1 = 5,
  privet = "Привет";
console.log(number1, privet); //5 Привет
let pri = 10;
console.log(pri); // 10
pri = 113;
console.log(pri); // 113

// 2.2 Константы (const) и устаревшее var
let number2 = 5;
console.log(number2); // 5
number2 = 10;
console.log(number2); // 10
// number = prompt("Введите свое число: ");
const num = 5;
/* num = 8; // TypeError: Assignment to constant variable.*/
debugger;
// 2.3 Правильные названия переменных
const username = "Vadim"; //flat
const userName = "Vadim"; // camel charset
const user_name = "Vadim"; // snake case
const UserName = "Vadim"; // Pascal case
//const user-name = "Vadim"; // kebab case

// 2.4 Строгий режим use strict
// "use strict";

// number3 = 5;
//console.log(number3);

// 2.5 Стиль кода

// 2.6 Отладка кода
let number_2 = 5;
// ... много строк кода
number_2 = 10;
// ... много строк кода
// alert(number_2);
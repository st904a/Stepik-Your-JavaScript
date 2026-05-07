"use strict";

// 6.1 Объявление функции

// alertHello();

// function alertHello() {
//   alert("Привет игрок!");
// };

// window.alertHello();

// 6.2 Функциональное выражение
// const alertHello1 = function() {
//       alert("Привет!");
//     }
// alertHello1();
// console.log(window);
// console.log(globalThis);

// 6.4 Блочная область видимости
// debugger;
// const num = 100;
// console.log(num);
// if (num === 100) {
//   const hello = "Привет";
//   console.log(hello);
//   console.log(num);
// }
// console.log(hello);

// 6.5 Функциональная видимость

// debugger;
// const num = 100;
// console.log(num);
// fn();
// function fn() {
//   const hello = "Привет";
//   console.log(hello);
//   console.log(num);
// }
// console.log(hello);

// debugger;
// let num = 100;
// console.log(num);
// fn();
// console.log(num);
// function fn() {
//   num = 50;
// }
// window.alert("Hi!");
// globalThis.alert("Friend");
// alert("How are you?");

// 6.6 Создание функции и scope
// debugger;

if (true) {
  fn();
  function fn() {
    console.log("Привет из блока IF.");
  }
  fn();
}

// const agree = confirm("Тебе нравится JS?");
// if (agree) {
//   answerYes()
// } else {
//   answerNo()
// }

// function answerYes() {
//   alert("Добро пожаловать на курсы JS.");
// }

// function answerNo() {
//   alert("Вам, наверное, подойдут другие курсы.");
// }

// 6.7 Создание переменной с var
if (false) {
  var message = "Привет";
}
console.log(message); // undefined

// 6.7 Параметры функции

// function alertHello(name, age = "неизвестен") {
//   alert(`Привет ${name}, твой возраст ${age}`);
// }
// alertHello("Василий"); // Привет Василий, твой возраст неизвестен
// alertHello("Василий", 48); // Привет Василий, твой возраст 48
// alertHello("Дмитрий", 51, "сантехник"); // Привет Дмитрий, твой возраст 51

/*Создайте функцию greetUser, которая принимает один аргумент — имя пользователя (строка). Функция должна выводить (через console.log) одно из двух сообщений в зависимости от имени:
Если имя — Павел или Олег, то функция должна вывести сообщение:
"Привет, [имя], вам доступны функции администратора."
Если передано любое другое имя, то функция должна вывести сообщение:
"Здравствуйте, [имя]."*/
function greetUser(name) {
  if (name == "Павел" || name == "Олег") {
    console.log(`Привет, ${name}, вам доступны функции администратора.`);
  } else {
    console.log(`Здравствуйте, ${name}.`);
  }
}
greetUser("Peter");
greetUser("Олег");
greetUser("Alex");
greetUser("Павел");

function countDrinkingResults(
  totalShots,
  claimedDrankShots,
  brokenShots,
  spilledShots,
) {
  if (totalShots > claimedDrankShots + brokenShots + spilledShots) {
    console.log(
      `Количество разбитых стопок: ${brokenShots}\nКоличество пролитых стопок: ${spilledShots}\nКоличество стопок, которое выпил каждый из друзей: ${claimedDrankShots / 2}`,
    );
  } else {
    console.log("Игорь явно вас обманывает!");
  }
}

countDrinkingResults(20, 12, 2, 1);
countDrinkingResults(20, 20, 2, 1);
countDrinkingResults(15, 8, 1, 0);

// 6.9 Возвращение значений из функции
// function askNumber() {
//   const userNumber = +prompt("Введите число");
//   return userNumber;
// }
// const userNumber = askNumber();
// console.log(userNumber);
function summa(a, b) {
  const sum = a + b;
  // return sum
}
const resultSum = summa(5, 10);

const ADMIN_ROLE = "ADMIN";
const USER_ROLE = "USER";

showAdminMessage(USER_ROLE);
// showAdminMessage(ADMIN_ROLE);

function showAdminMessage(userRole) {
  if (userRole !== ADMIN_ROLE) {
    return;
  }
  alert("Сообщение для админа.");
}

console.log(getTimeBySeconds(4875));

function getTimeBySeconds(sec) {
  const h = sec / 3600;
  const m = (sec / 60) % 60;
  const s = sec % 60;
  const resHours = Math.floor(h).toString().padStart(2, "0");
  const resMinutes = Math.floor(m).toString().padStart(2, "0");
  const resSec = s.toString().padStart(2, "0");
  return `${resHours}:${resMinutes}:${resSec}`;
}

console.log(maskCardNumber(1234567890098765));

function maskCardNumber(number) {
  const endDigit = number.toString().slice(-1 - 3);
  return "**** **** **** " + endDigit;
}

console.log(maskCardNumber("1234567890098765"));
// 6.11 Функция - это объект

console.log(sayHello);
console.dir(sayHello);

function sayHello() {
  console.log(123);
}
function sayHello(a, b) {
  console.log(a + b);
}
console.dir(sayHello.name);
console.dir(sayHello.length);

function saySomething() {
  console.log(2026);
}
console.log(saySomething);

// 6.12 Callback Функции
function saveInfo1(info) {
  console.log(`Прогноз на завтра: ${info} сохранено.`);
}
saveInfo1(-21); // Прогноз на завтра: -21 сохранено.

function saveInfo1(info) {
  console.log("Попытка сохранения информации.");
  if (Math.random() < 0.3) {
    console.log("Информация потеряна");
    return;
  }
  console.log(`Прогноз на завтра: ${info} сохранено.`);
}
saveInfo1(-22);

function saveInfo(info, successFn, failFn) {
  console.log("Попытка сохранения информации.");
  if (Math.random() < 0.3) {
    console.log("Информация потеряна.");
    failFn(info);
    return;
  }
  console.log(`Прогноз на завтра: ${info} сохранено.`);
  successFn(info);
}

saveInfo(
  -41,
  function first(info) {
    console.log(`${info}: Информация получена, обрабатывается.`);
  },
  function second(info) {
    console.log(`${info}: информация потеряна, повторите отправку`);
  },
);

saveInfo(
  "Осадки 40mm",
  function first(info) {
    console.log(`${info}: Информация получена, обрабатывается.`);
  },
  function second(info) {
    console.log(`${info}: информация потеряна, повторите отправку`);
  },
);
function first(info) {
  console.log(`${info}: Информация получена, обрабатывается.`);
}
function second(info) {
  console.log(`${info}: информация потеряна, повторите отправку`);
}

saveInfo("Циклон 'Улли'", first, second);

// 6.13 Стрелочные функции
const alertSayHello = () => {
  console.log("Привет друг!");
  console.log("Как дела");
};
alertSayHello();

const sum = (a, b) => {
  const anything = a + b;
  return anything + ": Результат сложения а и в";
};

console.log(sum("19", 66)); // 1966: Результат сложения а и в
console.log(sum(21, " век")); // 21 век: Результат сложения а и в
console.log(sum(21, 9)); // 30: Результат сложения а и в

// 6.14 Стек вызовов - callstack
fn1();
function fn1() {
  const num = 1;
  console.log(`fn${num} начала свою работу`);
  fn2();
  console.log(`fn${num} завершила свою работу`);
}
function fn2() {
  const num = 2;
  console.log(`Функция fn${num} Начала и завершила свою работу`);
}
// fn1 начала свою работу
// Функция fn2 Начала и завершила свою работу
// fn1 завершила свою работу

fn(3);
function fn(count) {
  console.log("Привет!", count);
  if (count > 0) {
    fn(count - 1);
  }
}

function sumNums(from, to) {
  if (from > to) {
    return 0;
  }
  return from + sumNums(from + 1, to);
}

console.log(sumNums(2, 5));

/**
 * Складывает два числа.
 * @param {number} a - Первое число.
 * @param {number} b - Второе число.
 * @returns {number} Сумма a и b.
 */
function add(a, b) {
  return a + b;
}

console.log(add(19, 3)); // 14
console.log(add("А и ", "Б")); // А и Б

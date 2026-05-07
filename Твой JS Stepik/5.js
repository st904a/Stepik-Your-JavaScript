"use strict";
// 5.1 Логика: if-else

let weather = "cold";

if (weather === "rainy") {
  console.log("возьмите зонт");
} else if (weather === "sunny") {
  console.log("возьмите очки");
} else if (weather === "cold") {
  console.log("одевайтесь теплее");
} else {
  console.log("хорошего вам дня");
}

// const lang = prompt("Назовите любимый язык программирования: ");
// if (lang === "javascript") {
//   console.log("Замечательный язык!");
// } else {
//   console.log("О! Вам надо познакомиться с JavaScript.")
// }

// const userName = prompt("Введите ваше имя: ");
// if (userName == "Alex") {
//   console.log("Hello admin!");
// }

// const payDay = +prompt("Сколько дней осталось до зарплаты?: ");
// if (payDay > 0) {
//   console.log(`До зарплаты еще ${payDay} суток, держись братан!`);
// } else {
//   console.log("Как ты умудрился уже все потратить?");
// }
let someone = "бумага";
if (someone === "бревно") {
  console.log("Есть два варианта, на дрова или бумагу");
} else {
  if (someone === "бумага") {
    console.log("Есть два варианта в офис или в туалет");
  } else {
    if (someone === "туалет") {
      console.log("Тут только 2 варианта!");
    }
  }
}
// const season = prompt("Ваше любимое время года?" );
let season = "лето";
if (season === "весна") {
  console.log(
    "Пора в лес за подснежниками, березовым соком, да и огород вас ждет!"
  );
} else if (season === "лето") {
  console.log(
    "Красиво и тепло, море, пляж, рыбалка, походы, путешествия, люблю лето!"
  );
} else if (season === "осень") {
  console.log("Золотое время сбора урожая, лес, грибы, закатки!");
} else if (season === "зима") {
  console.log(
    "Коньки, лыжи, зимняя рыбалка, мороз и солнце, главное одеться по погоде :)"
  );
} else {
  console.log("Такого времени года я не знаю :( ");
}

let size = undefined;

if (size === null || size === undefined) {
  console.log("Вы не выбрали размер!");
} else if (size.toLowerCase().trim() === "маленькая") {
  console.log("Маленькая пицца стоит 800 руб.");
} else if (size.toLowerCase().trim() === "средняя") {
  console.log("Средняя пицца стоит 1200 руб.");
} else if (size.toLowerCase().trim() === "большая") {
  console.log("Большая пицца стоит 1500 руб.");
} else {
  console.log("Такого размера у нас нет!");
}

// 5.2 Тернарный оператор
const userRole = "ADMIN";
let accessAllowed;
if (userRole === "ADMIN") {
  accessAllowed = true;
} else {
  accessAllowed = false;
}
console.log(accessAllowed); // true

accessAllowed = false;
if (userRole === "ADMIN") {
  accessAllowed = true;
}
console.log(accessAllowed); // true

const userRole1 = "USER";
const accessAllowed1 = userRole1 === "ADMIN" ? true : false;
console.log(accessAllowed1); // false

if (accessAllowed === true) {
  console.log("Доступ разрешен");
} else {
  console.log("Доступ запрещен");
}

accessAllowed ? console.log("Доступ разрешен") : "Доступ запрещен";
console.log(accessAllowed ? "Доступ разрешен" : "Доступ запрещен");
console.log(`Доступ ${accessAllowed ? "разрешен" : "запрещен"}`);

const userRole2 = "вася"; // Другое имя, другое сообщение.
const accessAllowed2 = userRole2 === "ADMIN";
console.log(`Доступ ${accessAllowed2 ? "разрешен" : "запрещен"}`);

// 5.3 Неправильное использование тернарного оператора
weather = "cold";
weather === "rainy"
  ? console.log("возьмите зонт")
  : weather === "sunny"
  ? console.log("возьмите очки")
  : weather === "cold"
  ? console.log("одевайтесь теплее")
  : console.log("хорошего вам дня");

// 5.4 Конструкция Switch
const color = "gray"; // prompt("Введите название цвета: ");
if (color === "red") {
  console.log("Код красного цвета #FF0000 или rgb(255,0,0)");
} else if (color === "green") {
  console.log("Код зеленого цвета #00FF00 или rgb(0,255,0)");
} else if (color === "blue") {
  console.log("Код синего цвета #0000FF или rgb(0,0,255)");
} else if (color === "gray" || color === "grey") {
  console.log("Код серого цвета #808080 или rgb(128,128,128)");
} else {
  console.log("Смотри таблицу соответствия цветов");
}

switch (color) {
  case "red":
    console.log("Код красного цвета #FF0000 или rgb(255,0,0)");
    break;
  case "green":
    console.log("Код зеленого цвета #00FF00 или rgb(0,255,0)");
    break;
  case "blue":
    console.log("Код синего цвета #0000FF или rgb(0,0,255)");
    break;
  case "gray":
    console.log("Код серого цвета #808080 или rgb(128,128,128)");
    break;
  case "grey":
    console.log("Код серого цвета #808080 или rgb(128,128,128)");
    break;
  default:
    console.log("Смотри таблицу соответствия цветов");
}

switch (5) {
  case 1:
    console.log(1);
    break;
  case "5":
    console.log("Это строка 5");
    break;
  case 5:
    console.log("Это число 5");
}
//
let animal = "тигр";
switch (animal) {
  case "кошка":
  case "собака":
  case "хомяк":
    console.log("Это домашнее животное.");
    break;
  case "птица":
  case "черепаха":
  case "ящерица":
  case "рыба":
    console.log("Это экзотический питомец.");
    break;
  default:
    console.log("Это мне неизвестно.");
}
// 5.5 Использование switch (true)
const num = 7;
switch (true) {
  case num === 5 || num === 10:
    console.log(num); // 10
    break;
  case num > 10 && num < 20:
    console.log("тоже работает если num !== 5 или num !== 10");
    break;
  case num > 5:
    console.log("это сообщение, если num = (6, 7, 8, 9)");
}

// 5.6 Задача 1 - Тебе нравится JS?
// const lang = confirm("Нравится ли вам JavaScript?");
// if (lang) {
//   alert("Конечно, отличный язык.");
// } else {
//   alert("Не нравится? Вы кнопкой ошиблись?");
// }

// 5.7 Задача 2 - Здороваемся по имени
/*Необходимо у пользователя спросить его имя и поздороваться с ним, используя это имя.
Если пользователь не введет имя, либо если имя будет пустой строкой, необходимо вывести сообщение "Введено неверное имя.". Любое сообщение должно выводиться в модальном окне.*/
// const userName = "Vadim" // prompt("Введите ваше имя: ");
// alert(
//   userName && userName.trim()
//     ? `Приветствую вас ${userName.trim()}`
//     : `Введено неверное имя.`
// );
/* Здороваемся по возрасту
Необходимо попросить пользователя ввести свой возраст.
В зависимости от ввода пользователя, нужно вывести соответствующее сообщение в консоль:
Пользователь ввел число от 0 до 18 - "Привет :)"
Пользователь ввел число от 18 до 50 - "Здравствуйте."
Пользователь ввел число от 50 до 100 - "Почетный возраст."
Пользователь ввел число больше или равное 100 - "А столько живут?" */
const age = 66.6; // prompt("Сколько вам лет?: ");
if (age === null) {
  console.log("Вы отменили ввод.");
} else if (age === "") {
  console.log("Вы забыли ввести возраст.");
} else if (age >= 0 && age < 18) {
  console.log("Привет :)");
} else if (age >= 18 && age < 50) {
  console.log("Здравствуйте.");
} else if (age >= 50 && age < 100) {
  console.log("Почетный возраст.");
} else if (age >= 100) {
  console.log("А столько живут?");
} else {
  console.log("Введено не число!");
}

//5.9 Задача 4 - Поиск по названию продукта
/*Пользователь должен ввести название товара, после чего мы должны в alert вывести цену данного товара в формате "Название товара: цена товара".

Товары, которые имеем и их цены:

"Мышка Б54": 2200
"Клавиатура К22": 9400
"Монитор М123": 52000
Если пользователь введет название товара, которого не существует, необходимо вывести сообщение: `Товар "название_введенного_товара" не найден`.

Необходимо сделать так, чтобы ввод букв не зависел от регистра, то есть, хоть пользователь введет строку "мЫшКА б54", мы все равно ответим ему ценой 2200.*/
// const good = prompt("Введите название товара:" );
// if (good == null || good == "") {
//   alert("Вы забыли ввести название товара")
// } else if (good.toLowerCase() === "мышка б54") {
//   alert(`"Мышка Б54": 2200`);
// } else if (good.toLowerCase() === "клавиатура к22") {
//   alert(`"Клавиатура К22": 9400`);
// } else if (good.toLowerCase() === "монитор м123") {
//   alert(`"Монитор М123": 52000`);
// } else {alert(`Товар ${good} не найден`)};

// 5.10 Задача 5 - Отгадай число
/*Создать переменную со случайным числом от 1 до 5 включительно.
Необходимо пользователя попросить отгадать загаданное число.

Если пользователь отгадывает число, необходимо вывести сообщение:
"Верно, я загадал число N." 
где вместо N должно быть подставлено загаданное число.

Если пользователь не отгадал число, необходимо вывести сообщение:
"Нет, не N1, я загадал число N2."
где N1 - число введенное пользователем, N2 - число, загаданное компьютером.

Если пользователь ввел не число, не целое число, либо число вне диапазона [1, 5], необходимо вывести сообщение:
"Необходимо было ввести целое число от 1 до 5 включительно."
Весь ввод и вывод должен осуществляться в модальном окне.*/

// Случайное число описано в теме 3.8
// Проверить на (НЕ) целое число можно так: !Number.isInteger(numberUser),
// но в пройденном материале, что то не встретил (или пропустил) Number.isInteger()
const number = Math.floor(Math.random() * 5) + 1;
const numberUser = +prompt("Сколько пальцев я показал? (от 1 до 5): ");
if (numberUser * 10 % 10 !== 0 || numberUser < 1 || numberUser > 5) {
  alert("Необходимо было ввести целое число от 1 до 5 включительно.");
} else if (numberUser === number) {
  alert(`Верно, я загадал число ${number}.`);
} else {
  alert(`Нет, не ${numberUser}, я загадал число ${number}.`);
}

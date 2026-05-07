"use strick";
// 4.1 Операторы и операнды
const numb = 5;
console.log(typeof numb); // number
console.log(5 + 7); // 12
// 4.2 Математические операторы
console.log(-14 - -8 * Math.floor(-14 / -8)); // -6
console.log(-14 % -8); // -6

console.log(-14 - -5 * Math.floor(-14 / -5)); // -4
console.log(-14 % -5); // 4

console.log(-16 - 7 * Math.floor(-16 / 7)); // 5
console.log(-16 % 7); // -2

console.log(5 - -3 * Math.floor(5 / -3)); // -1
console.log(5 % -3); // 2

console.log(-5 - 14 * Math.floor(-5 / 14)); // 9
console.log(-5 % 14); // -5
console.log(-5 - -14 * Math.floor(-5 / -14)); // -5
console.log(-5 % -14); // -5

console.log(5 % 3); // 5-3 = 2
console.log(7 % 3); // 7-3-3 = 1
console.log(9 % 3); // 9-3-3 = 0

console.log(1.23 % 1); // 0.22999999999999998

console.log(15 % 2); // 1 нечетное
console.log(16 % 2); // 0 четное
console.log(112439 % 10); // 9
console.log(112439 % 100); // 39

console.log(-3 - -12 * Math.floor(-3 / -12));
console.log(-3 % -12);

let number = 2345;
console.log(Math.trunc((number % 100) / 10));

// 4.3 Конкатенация
console.log(7 + 3); // 10
console.log("Привет! " + "Мир."); // Привет! Мир.

console.log(3 + 7 + "5"); // 105
console.log("7" + 3 + 7); // 737

// const num = prompt("Введите число")
// console.log(`Если у числу ${num} прибавить 5, то получим ${num + 5}`);
// Если у числу 10 прибавить 5, то получим 105

// const num1 = +prompt("Введите число")
// console.log(`Если у числу ${num1} прибавить 5, то получим ${num1 + 5}`);
// Если у числу 10 прибавить 5, то получим 15

console.log("Привет" * 10); // NaN
console.log(NaN * 10); // NaN

console.log("50" / 10); // 5
console.log("5" * "5"); // 25
console.log(5 ** "2"); // 25
console.log("50" - 10); // 40

// 4.4 Присваивание
let num = 5;
let tmp = null;
const result = (tmp = num);
console.log(result); // 5
console.log(tmp); // 5

console.log(num); // 5
num = num + 5; // 10, присваивание с действием
num += 5; // сокращенная запись
console.log(num); // 15
num -= 3;
console.log(num); // 12
num /= 4;
console.log(num); // 3
num **= 2;
console.log(num); // 9

// 4.5 Инкремент, декремент и запятая
let num5 = 5;
num5 = num5 + 1;
console.log(num5); // 6
num5 += 1;
console.log(num5); // 7
num5++;
console.log(num5); // 8
num5--;
console.log(num5); // 7

num5 = 5;
const prefix = ++num5;
console.log("num5 =", num5); // num5 = 6
console.log(prefix); //6

num5 = 5;
const postfix = num5++;
console.log("num5 =", num5); // num5 = 6
console.log(postfix); // 5

let a = 5,
  b = 10,
  c = 15;
console.log(a, b, c); // 5 10 15
const num2 = (2 + 2, 3 + 3, c - b);
console.log(num2); // 5

// 4.6 Сравнение
console.log(5 > 2); // true
console.log(5 < 2); // false

console.log(5 >= 2); // true
console.log(5 <= 2); // false

console.log(5 == 2); // false
console.log(5 === 2); // false

console.log(5 != 2); // true
console.log(5 !== 2); // true

console.log(2 == "2"); // true
console.log(2 === "2"); // false

console.log(2 != "2"); // false
console.log(2 !== "2"); // true

console.log(2 == "2"); // true
console.log(2 === +"2"); // true
console.log((2).toString() === "2"); // true

console.log(null == 0); // false
console.log(null > 0); // false
console.log(null >= 0); // true

// 4.7 Сравнение строк
console.log("hello" === "hello"); // true
console.log("мост" === "пост"); // false

console.log("b" > "a"); // true
console.log("Hello" < "hello"); // true

console.log("лом" > "лоб"); // true

console.log("Java" < "JavaScript"); // true
console.log("я".codePointAt(0)); // 1103
console.log("земля".codePointAt(4)); // 1103

console.log(String.fromCodePoint(1103)); // я
console.log(String.fromCodePoint(1080)); // и

console.log("ё" < "я"); // false
console.log("ё".codePointAt(0)); // 1105
console.log("ёмкой" > "ямкой"); // true

console.log("ёмкой".localeCompare("ямкой")); // -1
console.log("ёмкой".localeCompare("ёмкой")); // 0
console.log("ямкой".localeCompare("ёмкой")); // 1

console.log("лом".localeCompare("лоб")); // 1

console.log("мост" < "пост"); // true
/*Напишите программу для сравнения двух строк. В программе уже созданы две переменные str1 и str2. В них находятся строки для сравнения.

Требования
Если строка str1 больше строки str2, программа должна вывести 1.
Если строка str2 больше строки str1, программа должна вывести -1.
Если строки равны, программа должна вывести 0.
Примечание
Вспомните, какой метод можно для этого использовать и как им пользоваться.
Строки str1 и str2 уже созданы, вам их создавать не нужно.*/

let str1 = "привет";
let str2 = "пока";
console.log(str1.localeCompare(str2));

// 4.8 И, Или, Не (AND, OR, NOT)
const cnt = 5;
console.log(cnt < 0 || cnt > 3); // true
console.log(cnt < 0 || cnt < 3); // false

console.log(cnt > 0 && cnt > 3); // true
console.log(cnt > 0 && cnt < 3); // false

const firstName = "Vasja";
const lastName = "Pupkin";
console.log(firstName === "Vasja" && lastName === "Pupkin"); // true
console.log(firstName === "Vasja" && lastName === "Purkin"); // false

if (firstName === "Vasja" && lastName === "Pupkin") {
  console.log("Здравствуй Вася!");
} else {
  console.log("Нет такого пользователя, зарегистрируемся?");
}

const isUserAdmin = false; //
if (!isUserAdmin) {
  console.log("Этот пользователь не администратор");
}
// !isUserAdmin = true и выполняется код за if

// 4.9 Нюансы ИЛИ (||)
// const res = a > b || c < d;
console.log(100 || 0); // 100
console.log(-10 || 0); // -10
console.log(0 || 10); // 10

console.log(Boolean(10)); // true
console.log(10 || 100); // 10

console.log(0 || 100); // 100
console.log(0 || 0); // 0

console.log(0 || 50 || null || NaN); // 50
console.log(0 || false || null || NaN); // NaN
console.log(0 || null || false || null); // null

x = 0;
let digitNum = x || 21;
console.log(digitNum); // 21
x ||= 7; // краткая запись выражения  x = x || 7
digitNum = x || 21;
console.log(digitNum); // 7

let user = null; // name unknown
user = user || "Anonym";
console.log(user); // Anonym

if (user === null) {
  user === "Anonym";
}
console.log(user); // Anonym

user = "Vadim";
if (user === null) {
  user === "Anonym";
}
console.log(user); // Vadim

// 4.10 Нюансы И
console.log(50 && "hi" && null && 5); // null
console.log(50 && "hi" && NaN && false); // NaN
console.log(50 && "hi" && true && 5); // 5

let userStatus = "Администратор";
userStatus === "Администратор" && console.log("Полный доступ"); // Полный доступ
userStatus = null;
userStatus === "Администратор" && console.log("Полный доступ"); // ничего не выведется
userStatus = "Администратор";
if (userStatus === "Администратор") {
  console.log("У вас полный доступ");
}
// У вас полный доступ

userStatus &&= `${userStatus} - весельчак "У"`;
console.log(userStatus); // Администратор - весельчак "У"

userStatus = "Хакер";
if (userStatus) {
  userStatus = `${userStatus} - нехороший человек, редиска.`;
}
console.log(userStatus); // Хакер - нехороший человек, редиска.

userStatus = "";
if (userStatus) {
  userStatus = `${userStatus} - нехороший человек, редиска.`;
}
console.log(userStatus); // ничего не выведется
// 4.11 ?? - оператор нулевого слияния
let userName = null; // имя неизвестно
// userName = "Володя"; // имя известно
// userName = prompt("Введите ваше имя: "); // Диалог ввода имени
// console.log(`Привет, ${userName}`);
console.log(`Привет, ${userName || "Аноним."}`);
let messageCount = 15;
console.log(`Количество непрочитанных сообщений ${messageCount}`);
// Количество непрочитанных сообщений 15
messageCount = null; // количество неизвестно
console.log(`Количество непрочитанных сообщений ${messageCount}`);
// Количество непрочитанных сообщений null
console.log(
  `Количество непрочитанных сообщений ${messageCount || "неизвестно"}`
); // Количество непрочитанных сообщений неизвестно
messageCount = 0;
console.log(
  `Количество непрочитанных сообщений ${messageCount || "неизвестно"}`
);
// Количество непрочитанных сообщений неизвестно
console.log(
  `Количество непрочитанных сообщений ${messageCount ?? "неизвестно"}`
);
// Количество непрочитанных сообщений 0

console.log(null ?? 5); // 5
console.log(undefined ?? 10); // 10
console.log(false ?? 0); // false
console.log("Прикол" ?? null); // Прикол

userName = null;
userName ??= "Неизвестно";
console.log(userName); // Неизвестно

console.log(null ?? undefined ?? "не ждали, а вот так вот!");
// не ждали, а вот так вот!

console.log(("MC-21" && null) ?? "SSJ-100"); // SSJ-100
console.log(("MC-21" && "SSJ-100") ?? "B737"); // SSJ-100
console.log("SSJ-100" || (null ?? "B737")); // SSJ-100

// 4.12 Приоритет и ассоциативность
a = 1;
b = 2;
c = 3;
a = b = c;
console.log(a, b, c); // 3 3 3

// 4.13 Побитовые операторы
const digit = 124;
console.log(digit.toString(2)); // 1111100
"use strick";
let i = 0;
while (i < 3) {
  console.log(i + 1, "Ура!");
  i++;
}
// do while
i = 1;
do {
  console.log(`${i} - попугай(ев).`);
  i++;
} while (i <= 38);

let password; // здесь он пока undefined
// do {
//   password = prompt("Введите пароль (минимум 8 символов):", "");
// } while (password.length < 8);

// console.log("Пароль принят!");

i = 3;
while (i > 0) {
  console.log("Обратный отсчет", i);
  i--;
}
console.log("Старт!");

// Отсчёт ракетного запуска
function startRocketCountdown(initialCount) {
  while (initialCount >= 0) {
    console.log(initialCount);
    initialCount--;
  }
  console.log("Старт!");
}

startRocketCountdown(6);

for (let i = 0; i < 3; i++) {
  console.log("Выводим цифры", i + 1);
}

let total = 0; // Внешняя переменная
for (let i = 1; i <= 5; i++) {
  total += i; // Прибавляем значение к внешней переменной
}

console.log("Сумма:", total, i); // Выведет 15

// i растет, j уменьшается
for (let i = 0, j = 10; i <= 5; i++, j--) {
  console.log(`i: ${i}, j: ${j}`);
}
i = 1;
for (; i < 4; ) {
  console.log("Цифра", i);
  i++;
}

/* Сравниваем массивы
В коде у вас есть два массива arr1 и arr2, содержащие значения типа number.

Необходимо вывести в консоль true, если массивы содержат одинаковое количество значений, эти значения на одних и тех же местах и равны друг другу, иначе необходимо вывести false.

Примечание
Массивы arr1 и arr2 создавать не нужно, они уже созданы за вас.
В массивах могут встретиться любые значения типа number.*/
let arr1 = [1, 4, NaN, 2];
let arr2 = [1, 4, NaN, 2];

if (arr1.length !== arr2.length) {
  console.log("false");
} else {
  for (i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      console.log("false");
      break;
    }
  }
  console.log("true");
}

while (true) {
  const input = "7"; // prompt("Введите любое целое число: ");

  // Проверка на отмену (null) или пустую строку
  if (input === "" || input === null) {
    console.log("Вы ничего не ввели или отменили ввод, попробуйте еще раз!");
    continue;
  }

  // Преобразование строки в число
  const num = +input;

  // Проверка: является ли число целым и не NaN (на случай ввода букв)
  if (Number.isInteger(num) && input.trim() !== "") {
    console.log(`Ваше число: ${num}`);
    break; // Выход из цикла при правильном вводе
  } else {
    console.log(
      `В вашем вводе "${input}" присутствует не цифра или это не целое число!`,
    );
  }
}

for (let i = 0; i < 2; i++) {
  console.log(`i = ${i}`);
  for (let x = 0; x < 2; x++) {
    console.log(`\tx = ${x}`);
  }
}

/*Волшебная лестница чисел
Вы — строитель магической лестницы. Каждая ступенька этой лестницы состоит из чисел, расположенных в виде треугольника. Чем выше ступенька, тем больше чисел на ней, и они следуют по особым правилам.

Ваша задача — реализовать функцию printNumberStaircase, которая построит и выведет в консоль лестницу, используя вложенные циклы. Высота лестницы (n) задается параметром функции.

Примечание
Функция должна вывести лестницу в console.log().
Обратите внимание, что не должно быть пробелов в конце строки.
Проверять параметр n не нужно, он всегда будет положительным целым числом. */
const printNumberStaircase = (n) => {
  for (i = 1; i < n + 1; i++) {
    let result = [];
    for (let j = 0; j < i; j++) {
      result.push(i + j);
    }
    console.log(result.join(" "));
  }
};

printNumberStaircase(5);

// 8.6 Итерация по массиву
let arrDate = [15, "март", 2026];
console.log(arrDate[1]); // март
let idx = 2;
console.log(arrDate[idx]); // 2026
idx = 0;
console.log(arrDate[idx]); // 15

for (idx = 0; idx < 3; idx++) {
  console.log(arrDate[idx]);
}
// 15
// март
// 2026
arrDate = [15, "март", 2026, 19, 30];

for (idx = 0; idx < arrDate.length; idx++) {
  console.log(arrDate[idx]);
}
// 15
// март
// 2026
// 19
// 30
arrDate.reverse();
for (idx = 0; idx < arrDate.length; idx++) {
  console.log(arrDate[idx]);
}
//30
// 19
// 2026
// март
// 15
for (idx = arrDate.length - 1; idx >= 0; idx--) {
  console.log(arrDate[idx]);
}
// 15
// март
// 2026
// 19
// 30

//Преобразование массива в красивую строку
/*Вам нужно написать функцию formatArray(arr), которая принимает массив чисел и преобразует его в строку, где числа соединены стрелками ->. Результатом работы функции должна быть строка.
Примечание
Решить задачу можно по-разному, мне бы хотелось, чтобы вы сначала решили ее с помощью цикла.
Функция не должна ничего выводить, вызывать ее не нужно, она будет вызвана автоматически.
Важно, чтобы функция возвращала строку, даже если массив пустой. В этом случае результатом должна быть пустая строка ("").
Sample Input 1:
[10, 20, 30]
Sample Output 1:
10 -> 20 -> 30*/
const formatArray = (arr) => {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(arr[i]);
  }
  return result.join(" -> ");
};

console.log(formatArray([1.1, -2.2, 3.3]));

const formatArray0 = (arr) => {
  return arr.join(" -> ");
};

console.log(formatArray0([10, 20, 30]));
//Отсортирован ли массив
/*Необходимо реализовать функцию isSorted(arr), которая проверяет отсортирован ли переданный ей в параметры массив по возрастанию.

Примечание
Вызывать функцию, а также выводить что-либо, не нужно, функция будет вызвана автоматически.*/
function isSorted(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] > arr[i + 1]) return false;
  }
  return true;
}
console.log(isSorted([5, 4]));
// 8.7 for..in и for..of

// let arr = [33, 66, 99];
// for (let i = 0; i < arr.length; i++) {
//   const element = arr[i];
//   console.log(element);
// }
const arr = [33, 66, 99];

for (const element of arr) {
  console.log(element);
}
33;
66;
99;

// 8.8 Итерация по многомерным массивам

let multiArr = [
  [747, 318, 38],
  ["Boeing", "VOYAH", 1, false],
];

for (let i = 0; i < multiArr.length; i++) {
  // 1. Мы зашли во "внешний" массив.
  // multiArr[i] — это сейчас целый подмассив.

  for (let j = 0; j < multiArr[i].length; j++) {
    // 2. Мы зашли внутрь подмассива.
    // multiArr[i][j] — это конкретный "предмет".

    console.log(`Полка ${i}, предмет ${j}:`, multiArr[i][j]);
  }
}

multiArr = [
  [747, 318, 38],
  [7, 6, 2],
];

let totalSum = 0; // Наша "копилка"
for (let i = 0; i < multiArr.length; i++) {
  let totalSumRow = 0;
  for (const num of multiArr[i]) {
    totalSum += num; // Прибавляем каждое число к общей сумме
    totalSumRow += num;
  }
  console.log(`Сумма подмассива: №${i + 1} = ${totalSumRow}`);
}
console.log("Общая сумма:", totalSum);

let arr3 = [[5, 32, 15, 9], [83, -22, 7], [], [81, 10, 0]];
let res = 0;
for (let i of arr3) {
  for (let j of i) {
    if (j > 0) {
      res += j;
    }
  }
}
console.log(res);
// 242

//
function generateChessBoard(x) {
  let result = [];
  for (let i = 0; i < x; i++) {
    let arr = [];
    result.push(arr);
    for (let j = 0; j < x; j++) {
      if ((i + j) % 2 === 0) {
        arr.push(".");
      } else {
        arr.push("#");
      }
    }
  }
  return result;
}

console.log(generateChessBoard(3));

let maze = [
  ["S", "0", "0", "1"],
  ["0", "1", "0", "0"],
  ["0", "0", "E", "1"],
  ["1", "0", "1", "1"],
];
let x,
  y = 0;

function findExit(maze, row, col, path = [], visited = new Set()) {
  // Проверка выхода за границы лабиринта
  if (row < 0 || row >= maze.length || col < 0 || col >= maze[0].length) {
    return null;
  }

  const currentCell = maze[row][col];
  const positionKey = `${row},${col}`;

  // Проверка на стену или уже посещенную ячейку
  if (currentCell === "1" || visited.has(positionKey)) {
    return null;
  }

  // Добавляем текущую позицию в путь и отмечаем как посещенную
  path.push([row, col]);
  visited.add(positionKey);

  // Если нашли выход, возвращаем путь
  if (currentCell === "E") {
    return path;
  }

  // Пробуем двигаться во всех четырех направлениях
  const directions = [
    [0, 1], // вправо
    [1, 0], // вниз
    [0, -1], // влево
    [-1, 0], // вверх
  ];

  for (const [dr, dc] of directions) {
    const newRow = row + dr;
    const newCol = col + dc;

    const result = findExit(maze, newRow, newCol, [...path], new Set(visited));

    if (result) {
      return result;
    }
  }

  // Если ни одно направление не привело к выходу
  return null;
}

console.log(findExit(maze, 0, 0, (path = []), (visited = new Set())));

//Разворот массива

const arrayReverse = (arr) => arr.reverse();

console.log(arrayReverse([105, 104, 103, 102, 101]));

// Заполни массив нулями до длины

function fillArrToLength(arr, length) {
  const result = [];
  const maxLen = Math.max(arr.length, length);
  for (let i = 0; i < maxLen; i++) {
    result.push(arr[i] ?? 0);
  }
  return result;
}

const arr0 = [2, 6, 8, 7, 8, 11];
console.log(fillArrToLength(arr0, 5));

// Функция getArr принимает целое положительное число, необходимо реализовать 
//   функцию так, чтобы она возвращала массив, в котором будут записаны числа в 
//   убывающем порядке, которые кратны 3, до нуля включительно (смотри примеры).

function getArr(num) {
  const result = [];
  for (let i = num; i > -1; i--){
    if (i % 3 === 0) {
      result.push(i);
    }
  }
  return result;
}

console.log(getArr(17)); // [15, 12, 9, 6, 3, 0]

// Рисуем паттерн
// Необходимо реализовать функцию printSquare, которая будет выводить квадрат в консоль.
// Размер квадрата зависит от передаваемого в функцию аргумента.
// Квадрат должен быть выведен за один раз (один раз используем console.log, передавая в него одну строку).
// Аргумент должен быть целым числом, больше 1, если было передано некорректное значение, то ничего выводить не нужно.
function printSquare(lines) {
  for (let i = 0; i < lines; i++) {
    let arr = [];
    for (let j = 0; j < lines; j++){
      (i === 0 || j === 0 || i === lines-1 || j === lines-1) ? arr.push("#"): arr.push(" ");
    }
    console.log(...arr);
  }
}
printSquare(5);

/*Получение ближайших максимальных чисел
Функция getNearestToMax принимает массив чисел, необходимо реализовать функцию так, чтобы она вернула массив, содержащий элементы переданного массива, которые отличны от наибольшего элемента, но не более чем на 10%.*/
function getNearestToMax(arr) {
  const getMax = Math.max(...arr);
  const start = getMax - getMax / 10;
  const result = [];
  for (const item of arr) {
    (item >= start && item < getMax) ? result.push(item): [];
  }
  return result;
}

console.log(getNearestToMax([5, 88, 95, 100, 77, 21, 92])); // [95, 92]
console.log(getNearestToMax([2, 13, 95, 29, 19, 5, -5])); // []*/


const randomShuffle = (arr) => {  
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  } 
  return arr;
}
const myArr = [1, 2, 3, 4, 5];
console.log(randomShuffle(myArr)); // [ 2, 4, 3, 1, 5 ]

/*Проверка на правильность скобок
В функцию передается строка в которой находятся круглые скобки и другие символы, необходимо реализовать функцию так, чтобы она возвращала правду, если круглые скобки парные (открывающие и закрывающие), а также порядок открывающих и закрывающих скобок верно соблюден.
Необходимо проверять только круглые скобки, другие символы не играют никакого значения.
           
Примечание
Пар скобок может быть неограниченное количество.
Задание необходимо выполнить самостоятельно, в своем проекте.
Проверить решение можно по видео в следующем шаге.*/
function validParentheses(str) {
  let count = 0;
  for(char of str) {
    if (char === "(" )
      count++;
    if (char === ")")
      count--;
    // если ")" больше, чем "(", то для нее нет "(" count уйдет в минус
    if (count < 0 ) return false; 
  }
  // проверяем на парность ()
  return count === 0;
}

console.log(validParentheses("(Привет)")); // true
console.log(validParentheses("(Привет)оп-па!)")); // false
console.log(validParentheses("(ку))ку(")); // false




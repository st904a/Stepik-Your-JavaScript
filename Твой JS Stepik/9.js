"use strict";
const car = {
  automaker: "Opel",
  model: "Insignia",
  year: 2020,
};
console.log(car);
console.log(car.constructor);
console.log(car.model); // Insignia
console.log(console);

car.year = "Две тысячи двадцать";
car.color = "red";
console.log(car);

console.log(car.automaker); // Opel

const lotto = {
  11: "барабанные палочки",
  "Баба ягодка опять": 45,
  "Али-баба": 40,
  77: "Семен Семеныч",
  кол: 1,
  дед: 90,
};
console.log(lotto["Баба ягодка опять"]); // 45
console.log(lotto["11"]); //барабанные палочки
console.log(lotto["Али-баба"]); // 40
console.log(lotto.кол); // 1

const grandFather = "дед";
console.log(lotto[grandFather]); // 90

function createCompanyObject(name, address, timeStart, timeEnd) {
  return { name, address, time: `${timeStart} - ${timeEnd}` };
}

console.log(
  createCompanyObject("ТехКорп", "ул. Технологий, 123", "9:00", "18:00"),
);

// 9.2 Вычисляемые названия и значения свойств
const championship = "firstPlace";
const year = 2020;
const dog = {
  nikName: "Rex",
  [championship]: year,
  [contestantsKey()]: countValue(),
};
console.log(dog);

function contestantsKey() {
  return "Contestants";
}
function countValue() {
  return 121;
}

// const name = "Артем";
// const age = 30;

// // Вместо { name: name, age: age }
// const user = {
//   name,
//   age,
// };

// console.log(user);

function createPoint(x, y) {
  return { x, y }; // Создаст { x: значение_x, y: значение_y }
}
console.log(createPoint(34, -45)); //{ x: 34, y: -45 }

const userOne = { name: "Вадим", age: 60, city: "Минск" };

// Извлекаем нужные свойства в одноименные переменные
const { name, age } = userOne;

console.log(name); // Вадим
console.log(age); // 60

// 9.3 Свойства прототипа
const obj = {};
console.log(obj);
console.log(obj.constructor);
obj.constructor = "Привет";
console.log(obj);
//{ constructor: 'Привет' }

// Проверить наличие свойства в объекте JS можно оператором in (включая прототипы)
const arr = [2, 5, 7];
console.log(arr);
console.log(2 in arr); // true
console.log(5 in arr); // false
console.log("length" in arr); // true
console.log("join" in arr); // true
console.log("hasOwnProperty" in arr); // tru

const objN1 = {
  hello: "Привет!",
};
console.log("hello" in objN1); // true
console.log("Привет" in objN1); // false
console.log("constructor" in objN1); // true
console.log(objN1.hasOwnProperty("hello")); // true
console.log(objN1.hasOwnProperty("constructor")); // false

console.log(Object.hasOwn(objN1, "hello")); // true
console.log(Object.hasOwn(objN1, "constructor")); // false

// 9.5 Что использовать, массив или объект?
let userArr = ["Вадим", 60, "высшее"];
let userObj = {
  name: "Вадим",
  age: 60,
  education: "высшее",
};

console.log(
  `Студент ${userArr[0]}, возраст ${userArr[1]}, образование ${userArr[2]}.`,
);

console.log(
  `Студент ${userObj.name}, возраст ${userObj.age}, образование ${userObj.education}.`,
);

console.log(userArr[1]); // 60
console.log(userObj.age); // 60

userArr = ["Вадим", 2, 60, "высшее"];
console.log(userArr[1]); // 2
// userObj.children = 2;
userObj = {
  name: "Вадим",
  children: 2,
  age: 60,
  education: "высшее",
};
console.log(userArr); // [ 'Вадим', 2, 60, 'высшее' ]
console.log(userObj);
// { name: 'Вадим', children: 2, age: 60, education: 'высшее' }

const chinaCars = ["Byd", "Dongfeng", "Cherry", "Geely", "Voyah"];
const Voyah = {
  model: "Free",
  age: 2025,
  power: "490 kW",
  acceleration: 4.5,
  battery: "43 kWh",
};
console.log(chinaCars); // [ 'Byd', 'Dongfeng', 'Cherry', 'Geely' ]
console.log(Voyah); // { age: 2025, power: '490 kW', acceleration: 4.5, battery: '43 kWh' }
console.log(userObj.children);

// Посчитаем ингредиенты
/*Примечание
Для простоты, не существует единиц измерения количества (например, 1 фунт муки или 200 г сахара - это просто 1 или 200).
Ингредиенты, которых нет в предметах, можно рассматривать как 0.
Выводить ничего не нужно, необходимо только реализовать функцию.*/
let recipe = {
  apples: 3,
  flour: 300,
  sugar: 150,
  milk: 100,
};

let ingredients = {
  flour: 1200,
  sugar: 1200,
  eggs: 5,
  milk: 200,
};

function cakes(recipe, ingredients) {
  const counts = [];

  for (let key in recipe) {
    // Если ингредиента нет вернем 0
    if (!(key in ingredients)) {
      return 0;
    }
    // Считаем пирожные
    counts.push(Math.floor(ingredients[key] / recipe[key]));
  }

  // Находим мин в массиве
  return Math.min(...counts);
}

console.log(cakes(recipe, ingredients));

// 9.6 Методы
let user = {
  firstName: "Ольга",
  lastName: "Иванова",
};

// user.introduce = function () {};
// console.log(user);
/* {
  firstName: 'Ольга',
  lastName: 'Иванова',
  introduce: [Function (anonymous)]
}*/
// user.introduce = function () {
//   console.log(`Здравствуйте, меня зовут ${user.firstName} ${user.lastName}`);
// };
// console.log(user); // {firstName: 'Ольга', lastName: 'Иванова', introduce: ƒ}
// user.introduce(); // Здравствуйте, меня зовут Ольга Иванова

user = {
  firstName: "Ольга",
  lastName: "Иванова",
  introduce() {
    console.log(`Здравствуйте, меня зовут ${this.firstName} ${this.lastName}`);
  },
};

user.introduce(); // Здравствуйте, меня зовут Ольга Иванова
user.lastName = "Смирнова";
user.introduce(); // Здравствуйте, меня зовут Ольга Смирнова
// Управление фермерским роботом

const robot = {
  plants: ["морковь", "помидор", "картофель"],
  waterLevel: 100,
  waterPlants() {
    if (this.plants.length > 10) {
      console.log("Больше 10 кустов!");
      return;
    }
    const waterForOnePlant = 10;
    const plantsTakeWater = waterForOnePlant * this.plants.length;
    if (this.waterLevel >= plantsTakeWater) {
      this.waterLevel -= plantsTakeWater;
      console.log("Все растения политы");
    } else {
      console.log("Не хватает воды, пополните бак!");
    }
  },
  refillWater() {
    this.waterLevel = 100;
    console.log("Бак с водой пополнен");
  },
};

const doctor = {
  name: "Анна",
  introduce: () => {
    console.log(`Я ${this.name} - стоматолог.`);
  },
};
doctor.introduce(); // Я  - стоматолог.

console.log(this); // Window {window: Window, self: Window, document: document, name: '', location: Location, …}
const fn = () => {
  console.log(`Я ${this.name} - стоматолог.`);
};
console.log(this); //Window {window: Window, self: Window, document: document, name: '', location: Location, …}
fn(); // Я  - стоматолог.

const doc = {
  name: "Анна",
  method() {
    return () => {
      console.log(`Я ${this.name} - стоматолог.`);
    };
  },
};
const fnc = doc.method();
fnc(); // Я Анна - стоматолог.

// 9.9
// const chinaCar = {
//   model: "Voyah",
//   _engine: "Hybrid",
// };

// const chinaCar = {
//   model: "Voyah",
//   _engine: "Hybrid",
//   hasAccess() {
//     if (this._engine === "Hybrid") {
//       return true;
//     }
//     return false;
//   },
// };
const chinaCar = {
  model: "Voyah",
  _engine: "Hybrid",
  hasAccess() {
    return this._engine === "Hybrid";
  },
};

console.log(chinaCar); // { model: 'Voyah', _engine: 'Hybrid' }
console.log(chinaCar._engine); // Hybrid
console.log(chinaCar.hasAccess()); // Выведет: true

// Мы можем изменить "приватное" свойство снаружи
chinaCar._engine = "Electric";

console.log(chinaCar.hasAccess()); // Выведет: false (так как условие больше не выполняется)

// Анализ коллекции космических артефактов
function analyzeArtifacts(artifacts) {
  let maxExhibits = 0;
  for (let key in artifacts) {
    console.log(
      `Артефакт ${key}: Тип - ${artifacts[key].type}, Год - ${artifacts[key].year}, Показы - ${artifacts[key].exhibits}`,
    );
    if (maxExhibits <= artifacts[key].exhibits) {
      maxExhibits = artifacts[key].exhibits;
    }
  }
  console.log();
  console.log(
    `Артефакты с наибольшим количеством показов (количество показов ${maxExhibits}):`,
  );
  const countType = {};
  for (let key in artifacts) {
    let type = artifacts[key].type;
    let exhibits = artifacts[key].exhibits;
    let years = artifacts[key].year;
    if (exhibits === maxExhibits) {
      console.log(`Артефакт ${key}: Тип - ${type}, Год - ${years}`);
    }
    if (countType[type]) {
      countType[type] += 1;
    } else {
      countType[type] = 1;
    }
  }
  console.log();
  console.log("Количество артефактов по типу:");
  for (let type in countType) {
    console.log(`${type}: ${countType[type]}`);
  }
}

const artifacts = {
  C001: { type: "модуль", year: 1998, exhibits: 30 },
  C002: { type: "луноход", year: 1970, exhibits: 18 },
  C003: { type: "модуль", year: 2001, exhibits: 22 },
  C004: { type: "модуль", year: 2005, exhibits: 30 },
};

analyzeArtifacts(artifacts);

// 9.10 Объект в цикле for..in
const termJS = {
  Object: "Структура данных, где информация хранится в парах 'ключ: значение'",
  Function: "Набор инструкций, который можно вызвать по имени.",
  Array:
    "Список элементов по порядку. Например, список покупок или имен пользователей.",
};
for (const key in termJS) {
  const element = termJS[key];
  console.log(`${key} - ${element}`);
}
/*Object - Структура данных, где информация хранится в парах 'ключ: значение'
Function - Набор инструкций, который можно вызвать по имени.
Array - Список элементов по порядку. Например, список покупок или имен пользователей.*/

console.log(termJS);

const userOk = { name: "Вадим", age: 60, city: "Минск" };
//Object.keys  Получение перечисляемых свойств объекта userOk, включая прототипы
const keys = Object.keys(userOk);
// Получение ключей
console.log(keys); // ['name', 'age', 'city']
for (const key of keys) {
  console.log(userOk[key]);
}

// Получение значений
console.log(Object.values(userOk)); // ['John', 30, 'New York']

const entries = Object.entries(userOk);
console.log(entries); // [['name', 'Вадим'], ['age', 60], ['city', 'Минск']]
for (const entry of entries) {
  console.log(`Получаем пары ключ ${entry[0]} - значение ${entry[1]}`);
}
// Получаем пары ключ name - значение Вадим
// Получаем пары ключ age - значение 60
// Получаем пары ключ city - значение Минск

// 9.12 Вложенные объекты
const order = {
  id: 532,
  buyer: {
    firstName: "Василий",
    lastName: "Пупкин",
  },
  goods: [
    { id: 1234, title: "pc mouse", price: 8, quantity: 2 },
    {
      id: 4534,
      title: "keyboard",
      price: 55,
      quantity: 1,
    },
    {
      id: 342,
      title: "Monitor",
      price: 520,
      quantity: 1,
    },
  ],
};
// id заказа
console.log(order.id); // 532
// Имя фамилия покупателя
console.log(`Покупатель: ${order.buyer.firstName} ${order.buyer.lastName}`); //Покупатель: Василий Пупкин
// Сумма заказа
let priceOrder = 0;
for (let i = 0; i < order.goods.length; i++) {
  priceOrder += order.goods[i].price * order.goods[i].quantity;
}
console.log(`Общая стоимость заказа: ${priceOrder} BYN`);
// Получение в строке id товаров
let idOrder = [];
for (let i = 0; i < order.goods.length; i++) {
  idOrder.push(order.goods[i].id);
}
console.log(...idOrder); // 1234 4534 342
console.log(`ID товаров: ${idOrder.join(", ")}`);
// ID товаров: 1234, 4534, 342

//
const data = {
  user: {
    id: 5,
    name: "Павел",
    age: 35,
    email: "pavel@example.com",
    address: {
      street: "Невский проспект",
      city: "Санкт-Петербург",
      postalCode: "101150",
    },
    hobbies: ["программирование", "преподавание", "барабаны"],
    friends: [
      {
        id: 3,
        name: "Игорь",
        age: 37,
        interests: ["программирование", "кошки"],
      },
      {
        id: 6,
        name: "Алексей",
        age: 34,
        interests: ["прогулка", "преподавание", "танцы"],
      },
    ],
  },
  settings: {
    theme: "light",
    notifications: {
      email: false,
      sms: true,
      push: true,
    },
    language: "ru",
  },
  activities: [
    {
      type: "work",
      date: "2024-09-21",
      duration: 120,
      details: {
        activityType: "работа",
        codeLines: 550,
      },
    },
    {
      type: "work",
      date: "2024-09-22",
      duration: 90,
      details: {
        activityType: "проведение урока",
        group: 24250,
      },
    },
    {
      type: "sleep",
      date: "2024-09-23",
      duration: 490,
      details: {
        with: "жена",
      },
    },
  ],
};
/* Необходимо вывести в консоль объект, в котором будут свойства:
Необходимо вывести в консоль объект, в котором будут свойства:

name - имя пользователя, например "Иван".
address - строка вида "Город, Улица", например "Москва, Красная площадь".
friends - массив с именами всех друзей, например ["Мария", "Алексей"].
notifications - массив с уведомлениями, которые активны у пользователя, в порядке их упоминания, например ["email", "push"].
activityTypes - массив, с уникальными значениями всех типов активностей, в порядке их упоминания, без повторов, например ["workout", "reading"].
Примечание
В объекте должны все свойства располагаться (либо должны быть записаны) в том же порядке, который указан в задании.
{ name: 'Иван',
  address: 'Москва, Красная площадь',
  friends: [ 'Мария', 'Алексей' ],
  notifications: [ 'email', 'push' ],
  activityTypes: [ 'workout', 'reading' ] }
*/
let fr = [];
for (let i = 0; i < data.user.friends.length; i++) {
  fr.push(data.user.friends[i].name);
}
let notification = Object.entries(data.settings.notifications);
let ntf = [];
for (const [communication, yes] of notification) {
  if (yes) {
    ntf.push(communication);
  }
}

let act = [];
for (let i = 0; i < data.activities.length; ++i) {
  if (!act.includes(data.activities[i].type)) {
    act.push(data.activities[i].type);
  }
}

const result = {
  name: data.user.name,
  address: `${data.user.address.city}, ${data.user.address.street}`,
  friends: fr,
  notifications: ntf,
  activityTypes: act,
};

console.log(result);

let flowers = {
  title: "Роза",
  price: 10,
};
console.log(flowers); // { title: 'Роза', price: 10 }
// присвоить новые свойства
flowers.title = "Тюльпан";
flowers.price = 6;
console.log(flowers); // { title: 'Тюльпан', price: 6 }

flowers = {
  title: "Роза",
  price: 10,
  setTitle(title){
    this.title = title;
    return this;
    
  },
  setPrice(price){
    this.price = price;
    return this
  },
};

flowers.setTitle("Гвоздика");
flowers.setPrice(5);

console.log(flowers); /* {
  title: 'Гвоздика',
  price: 5,
  setTitle: [Function: setTitle],
  setPrice: [Function: setPrice]
} */

 flowers.setPrice(7).setTitle("Ирис");
 console.log(flowers); 
 /*{
  title: 'Ирис',
  price: 7,
  setTitle: [Function: setTitle],
  setPrice: [Function: setPrice]
} */


// 9.14 Оператор опциональной последовательности
const order052026 = {
  title: "Микрофон",
  price: 115, 
  user: {
    id: 2115,
    name: "Павел",
    referer: {
      id: 1013,
      name: "Игорь",
      referer: null,
    }
  }
}
console.log(order052026);
/*{title: 'Микрофон', price: 115, user: {…}}
price: 115
title: "Микрофон"
user: {id: 2115, name: 'Павел', referer: {…}}
[[Prototype]]: Object} */

console.log(order052026.user.name); // Павел 
if (order052026.user.referer) {
    console.log(order052026.user.referer.name);
};
if (order052026.user.referer.referer) {
    console.log(order052026.user.referer.referer.name) // Сюда не попадем, ошибки не будет
} ;

console.log(order052026.user.referer?.name); // Игорь
console.log(order052026.user.referer?.['referer']?.referer?.referer?.name); // undefined

let buyer = order052026.user;
while(buyer) {
  console.log(buyer.name);
  buyer = buyer.referer;
}
// Павел
// Игорь
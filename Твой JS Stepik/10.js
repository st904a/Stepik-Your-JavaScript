"use strict";
const character = {
  name: "",
  class: "",
  level: 1,
  skills: [],

  setName(name) {
    this.name = name;
    return this;
  },

  setClass(className) {
    this.class = className;
    return this;
  },

  addSkill(skill) {
    this.skills.push(skill);
    return this;
  },

  levelUp() {
    this.level++;
    return this;
  },

  getSummary() {
    let skillMessages = "";

    if (this.skills.length === 0) {
      skillMessages = "нет";
    } else if (this.skills.length === 1) {
      skillMessages = this.skills[0];
    } else {
      const lastSkill = this.skills[this.skills.length - 1];
      const otherSkills = this.skills.slice(0, -1).join(", ");
      skillMessages = `${otherSkills} и ${lastSkill}`;
    }

    return `Имя: ${this.name}, Класс: ${this.class}, Уровень: ${this.level}, Навыки: ${skillMessages}`;
  },
};

const hero = character
  .setName("Воин")
  .setClass("Маг")
  .addSkill("Базовое атакующее заклинание")
  .addSkill("Лед")
  .levelUp()
  .levelUp()
  .levelUp();

console.log(hero.getSummary());

// Превращаем массив в обычный объект

function transformArrToObject(arr) {
  // создаем новый объект
  const ourObject = {};
  // циклом проходим по объектам в массиве
  for (let i = 0; i < arr.length; i++) {
    // извлекаем ключ и значение для результирующего объекта
    let key = arr[i].name;
    let val = arr[i].value;
    // записываем пары ключ значение в наш объект
    ourObject[key] = val;
  }
  // возвращаем собранный из объектов объект.
  return ourObject;
}

const arr = [
  { name: "name", value: "Анатолий" },
  { name: "age", value: 40 },
];

console.log(transformArrToObject(arr)); // {name: 'Анатолий', age: 40}

/*Ищем самый часто повторяющийся символ</h2>
Необходимо реализовать функцию, в которую будет передаваться произвольная строка.
Функции необходимо вернуть самый часто повторяемый символ в строке (регистронезависимо).
Если несколько символов набрали одинаковое количество упоминаний, нужно вернуть любой из них. */

function getFrequentlyRepeatedSymbol(str) {
  // Создаем массив символов строки
  str = str.toLowerCase().split("");
  // Создадим объект, где ключи - символы, значение их количество в строке
  let count = {};
  for (let sign of str) {
    count[sign] = (count[sign] || 0) + 1;
  }
  //Ищем символ который встречается чаще всего
  let maxCount = 0;
  let letter = null;
  for (let [k, v] of Object.entries(count)) {
    if (v > maxCount) {
      maxCount = v;
      letter = k;
    }
  }
  return letter;
}

console.log(getFrequentlyRepeatedSymbol("Шкодили-шкодили, да не нашкодили")); // и
console.log(
  getFrequentlyRepeatedSymbol(
    "Карл у Клары украл кораллы, Клара у Карла украла кларнет",
  ),
); // а
// По условию только 3 реферера получат вознаграждение
const referrerPercents = [3, 1, 0.5];
const order = {
  id: 245,
  totalPrice: 78202,
  user: "Павел",
  referrer: {
    id: 132,
    name: "Igor",
    referrer: {
      id: 33,
      name: "Иван",
      referrer: {
        id: 12,
        name: "Ольга",
        referrer: {
          id: 3,
          name: "Света",
          referrer: null,
        },
      },
    },
  },
  referrerPayouts() {
    const refererArr = [];

    let buyer = this.referrer;
    let i = 0;
    // Для всех рефереров
    while (buyer) {
      // Если нам нужны только те кто получит вознаграждение
      // while (i < referrerPercents.length) {
      refererArr.push({
        id: buyer.id,
        name: buyer.name,
        payout: (this.totalPrice / 100) * referrerPercents[i] || 0,
      });
      buyer = buyer.referrer;
      i++;
    }
    return refererArr;
  },
};

console.log(order.referrerPayouts());

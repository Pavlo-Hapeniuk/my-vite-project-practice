<!-- 🧩 Завдання:

Створи два файли:

math.js — у ньому зроби функції add(a, b) і multiply(a, b).

main.js — імпортуй їх і виведи результати у консоль.

Потім додай ще одну функцію subtract(a, b) і переконайся, що тобі не потрібно змінювати інші модулі. -->

<!-- 🧩 Завдання:

Створи 3 файли:

math.js — з функціями add, subtract, multiply, divide.

text.js — з функцією capitalize(str) (перша літера велика).

main.js — імпортуй усе і протестуй у консолі.

У браузері підключи main.js через <script type="module">.

Подумай: чи можна було б ці функції використати і в іншому проєкті? Так, можна -->

<!-- 🧩 Завдання:

Створи файл logger.js, у якому буде:

export default function log(message) {
  console.log("🧭 Log:", message);
}


Імпортуй його у main.js:

import log from "./logger.js";
log("Привіт із default export!");


Додай у той самий файл ще іменований експорт:

export const appVersion = "1.0.0";


І в main.js імпортуй обидва:

import log, { appVersion } from "./logger.js";
log(`Поточна версія: ${appVersion}`); -->

<!-- 🧩 Практичне завдання:

Створи файл services.js:

export function fetchData() {
  return "дані з сервера";
}

export function fetchDataLocal() {
  return "дані з локального джерела";
}


Імпортуй обидві функції у main.js, перейменувавши одну з них:

import { fetchData, fetchDataLocal as fetchLocal } from "./services.js";

console.log(fetchData());  // дані з сервера
console.log(fetchLocal()); // дані з локального джерела


Подумай, чому перейменування тут зручно. -->

<!-- 🧩 Практичне завдання:

Створи файл utils.js з кількома функціями:

export function capitalize(str) { return str[0].toUpperCase() + str.slice(1); }
export function lowerCase(str) { return str.toLowerCase(); }
export function trim(str) { return str.trim(); }


Імпортуй усі функції в main.js через простір імен:

import * as utils from "./utils.js";

console.log(utils.capitalize("hello")); // Hello
console.log(utils.lowerCase("WORLD"));  // world
console.log(utils.trim("   trim me   ")); // trim me


Подумай, чому namespace import тут зручніше, ніж імпорт кожної функції окремо. -->

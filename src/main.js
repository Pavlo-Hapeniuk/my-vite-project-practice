import "./style.css";
import javascriptLogo from "./javascript.svg";
import viteLogo from "/vite.svg";
import { setupCounter } from "./counter.js";
import { add, divide, multiply, subtract } from "./math.js";
import { capitalize } from "./text.js";
import { roundToTwo } from "./helpers.js";

import log, { appVersion } from "./logger.js";

import * as utils from "./utils.js";

import { fetchData, fetchDataLocal as fetchLocal } from "./services.js";

document.querySelector("#app").innerHTML = `
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
      <img src="${javascriptLogo}" class="logo vanilla" alt="JavaScript logo" />
    </a>
    <h1>Hello Vite!</h1>
    <div class="card">
      <button id="counter" type="button"></button>
    </div>
    <p class="read-the-docs">
      Click on the Vite logo to learn more
    </p>
  </div>
`;

setupCounter(document.querySelector("#counter"));

// ==================================================

console.log(add(0, 4));
console.log(divide(9, 3));
console.log(multiply(1, 2));
console.log(subtract(5, 4));

console.log(capitalize("Money"));

console.log(roundToTwo(300.1544));

log("Привіт із default export!");
log(`Поточна версія: ${appVersion}`);

console.log(utils.round(3.14));
console.log(utils.ceil(3.14));

console.log(fetchData()); // дані з сервера
console.log(fetchLocal()); // дані з локального джерела

console.log(utils.capitalize("hello")); // Hello
console.log(utils.lowerCase("WORLD")); // world
console.log(utils.trim("   trim me   ")); // trim me

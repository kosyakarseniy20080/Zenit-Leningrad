let price = 10000;
let range = "day";

let range;

if (range === "month") {
  range = "месяц";
} else if (range === "day") {
  range = "день";
} else if (range === "week") {
  range = "неделю";
}

console.log('${price} Р в ${range}');

let temp = 25;
let weather = "clear";
let activity;

if (temp >= 25 && weather === "clear") {
  activity = "golf";
} else if ((temp >= 10 && temp <= 24) || weather === "cloudy") {
  activity = "bowling";
} else {
  activity = "hiking";
}

console.log(activity);

let a = 2;
let b = 0;
let sign = "/";

if (sign === "+") {
  console.log(a + b);
} else if (sign === "-") {
  console.log(a - b);
} else if (sign === "*") {
  console.log(a * b);
} else if (sign === "/") {
  if (b === 0) {
    console.log("Делить на 0 нельзя!");
  } else {
    console.log(a / b);
  }
}

let word = 'меню';
let root = Math.sqrt(word.length);

let result = Number.isInteger(root) ? 1 : 0;

console.log(result);
let isActive = "true";

let isActiveOne = true;

console.log(typeof isActive);
console.log(typeof isActiveOne);

let check = 5 == "5";
let check_1 = 5 === 5;
let check_2 = 5 != 5;

let age = 20;

if (age < 25) {
  console.log(`Du tuoi di lam - index.js:15`);
} else if (age < 45) {
  console.log(`Chua du tuoi di lam - index.js:17`);
} else {
  console.log(`Toi thich - index.js:19`);
}

// toan tu 3 ngoi
let city = age > 25 ? "Ha Noi" : "Ha Nam";
console.log(city);

let point = 9;
let ageOne = 20;

if (point > 9 && ageOne > 18) {
  console.log(`Do dai hoc roi - index.js:30`);
} else {
  console.log(`Truot dai hoc - index.js:32`);
}

let day = 10;
switch (day) {
  case 10:
    console.log(`Hom nay la ngay 1 - index.js:38`);
    break;
  case 2:
    console.log(`Hom nay la ngay 2 - index.js:41`);
    break;
  default:
    console.log(`Hom nay la ngay nghi - index.js:44`);
    break;
}

let checked = -2;
if (checked) {
  console.log(`Tra ve khi gia tri la true - index.js:50`);
} else {
  console.log(`Tra ve khi gia tri la false - index.js:52`);
}
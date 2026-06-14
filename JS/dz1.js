const name = prompt("Ваше ім'я:");
alert(`Привіт, ${name}!`);

const currentYear = 2026;
const birthYear = Number(prompt("Ваш рік народження:"));
alert(`Вам ${currentYear - birthYear} років`);

const squareSide = Number(prompt("Довжина сторони квадрата:"));
alert(`Периметр квадрата: ${squareSide * 4}`);

const radius = Number(prompt("Радіус кола:"));
alert(`Площа кола: ${Math.PI * radius * radius}`);

const distance = Number(prompt("Відстань між містами (км):"));
const time = Number(prompt("Час у дорозі (год):"));
alert(`Потрібна швидкість: ${distance / time} км/год`);

const usd = Number(prompt("Сума в доларах:"));
const usdToEur = 0.92;
alert(`В євро: ${usd * usdToEur}`);

const flashSizeGb = Number(prompt("Обсяг флешки (ГБ):"));
const flashSizeMb = flashSizeGb * 1024;
alert(`Файлів вміститься: ${Math.floor(flashSizeMb / 820)}`);

const money = Number(prompt("Сума грошей:"));
const chocolatePrice = Number(prompt("Ціна шоколадки:"));
const chocolates = Math.floor(money / chocolatePrice);
const change = money % chocolatePrice;
alert(`Шоколадок: ${chocolates}, решта: ${change}`);

const num = prompt("Введіть тризначне число:");
const reversed = num.split("").reverse().join("");
alert(`Перевернуте число: ${reversed}`);

const integer = Number(prompt("Введіть ціле число:"));
alert(integer % 2 === 0 && "Парне" || "Непарне");

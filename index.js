// 

// =========================
// Завдання 1 — Promise.all
// =========================
const delayedPromise = (value, delay) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
};

const promisesAll = [
  delayedPromise("A", 1000),
  delayedPromise("B", 2000),
  delayedPromise("C", 1500),
  delayedPromise("D", 3000),
  delayedPromise("E", 2500),
];

Promise.all(promisesAll)
  .then((results) => {
    console.log("✅ Усі проміси виконані:");
    console.log(results); // ["A", "B", "C", "D", "E"]
  })
  .catch((error) => {
    console.error("❌ Сталася помилка:", error);
  });

// =========================
// Завдання 2 — Promise.race
// =========================
const randomDelay = (value) => {
  const delay = Math.floor(Math.random() * (5000 - 1000 + 1)) + 1000;
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`${value} (затримка: ${delay}мс)`);
    }, delay);
  });
};

const promisesRace = [
  randomDelay("🏎️ Машина"),
  randomDelay("🚲 Велосипед"),
  randomDelay("🚀 Ракета"),
  randomDelay("🚂 Потяг"),
  randomDelay("🚕 Таксі"),
];

Promise.race(promisesRace)
  .then((winner) => {
    console.log("🥇 Найшвидший проміс:", winner);
  })
  .catch((error) => {
    console.error("❌ Сталася помилка:", error);
  });

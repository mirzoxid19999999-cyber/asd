// 1. String
let ism = String(prompt("Ismingizni kiriting:"));

// 2. Number
let yosh = Number(prompt("Yoshingizni kiriting:"));

// 3. Boolean
let javob = prompt("Dasturlashni bilasizmi? (true/false)");
let dasturchimi = (javob.toLowerCase() === "true");

// Natijalarni konsolda tekshirish
console.log(ism, typeof ism);
console.log(yosh, typeof yosh);
console.log(dasturchimi, typeof dasturchimi);
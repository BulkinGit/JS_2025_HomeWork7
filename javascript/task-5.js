/*
Задача 5. Створити окремі функції, які переводять:
1)	Сантиметри у дюйми;
2)	Кілограми у фунти;
3)	Кілометри у милі.

*/

if (confirm("Почати тестування?")) {
  const getCm = (cm) => cm * 0.3937;
  const getKg = (kg) => kg * 2.20462;
  const getKm = (km) => km * 0.621371192;

  let conversionCm = parseFloat(prompt("введіть кількість сантиметрів", " "));
  let conversionKg = parseFloat(prompt("введіть кількість кілограмів", " "));
  let conversionKm = parseFloat(prompt("введіть кількість кілометрів", " "));
  let valueGetCm = getCm(conversionCm).toFixed(2);
  let valueGetLb = getKg(conversionKg).toFixed(2);
  let valueGetKm = getKm(conversionKm).toFixed(2);
  document.write(`${conversionCm}cm = ${valueGetCm}" <hr>`);
  document.write(`${conversionKg}kg = ${valueGetLb} lb <hr>`);
  document.write(`${conversionKm}km = ${valueGetKm} mi <hr>`);
}

/*
  Задача 3. Створити окремі функції, які для 4 чисел знаходять: <br>
    1)суму; <br>
    2)добуток; <br>
    3)середнє арифметичне; <br>
    4)мінімальне значення.
*/

if (confirm("Почати тестування?")) {
  let totalNumber;
  function getSumNumber(num1, num2, num3, num4) {
    totalNumber = num1 + num2 + num3 + num4;
    return totalNumber;
  }
  function getProdNumber(num1, num2, num3, num4) {
    totalNumber = num1 * num2 * num3 * num4;
    return totalNumber;
  }
  function getMediumNumber(num1, num2, num3, num4) {
    totalNumber = (num1 + num2 + num3 + num4) / 4;
    return totalNumber;
  }
  function getMinNumber(num1, num2, num3, num4) {
    let minVal = num1;
    if (num2 < minVal) minVal = num2;
    if (num3 < minVal) minVal = num3;
    if (num4 < minVal) minVal = num4;
    return minVal;
  }
  const num1 = parseInt(prompt(`num1`, " "));
  const num2 = parseInt(prompt(`num1`, " "));
  const num3 = parseInt(prompt(`num1`, " "));
  const num4 = parseInt(prompt(`num1`, " "));

  let sumResult = getSumNumber(num1, num2, num3, num4);
  let prodResult = getProdNumber(num1, num2, num3, num4);
  let mediumResult = getMediumNumber(num1, num2, num3, num4);
  let minResult = getMinNumber(num1, num2, num3, num4);
  document.write(`сума чисел = ${sumResult}`);
  document.write("<hr>");
  document.write(`добуток чисел = ${prodResult}`);
  document.write("<hr>");
  document.write(`середнє арифметичне = ${mediumResult}`);
  document.write("<hr>");
  document.write(`мінімальне число = ${minResult}`);
  document.write("<hr>");
}

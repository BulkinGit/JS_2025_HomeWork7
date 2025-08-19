/*
2. Створити функцію, яка за номером дня дозволяє з’ясувати чи є цей день робочим.
*/

if (confirm("Почати тестування?")) {
  function dayShow() {
    // let day;
    const numDay = parseInt(prompt("введіть номер дня тижня", "2"));
    if (numDay >= 1 && numDay <= 5) {
      document.write("робочі дні тижня");
    } else if (numDay === 6 || numDay === 7) {
      document.write("вихідні дні тижня");
    } else {
      document.write("це не число дня тижня");
    }
  }

  dayShow();
}

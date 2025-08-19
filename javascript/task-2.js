/*
1. Створити функцію, яка за номером місяця повертає його назву.
January - Січень
February - Лютий
March - Березень
April - Квітень
May - Травень
June - Червень
July - Липень
August - Серпень
September - Вересень
October - Жовтень
November - Листопад
December - Грудень
*/

if (confirm("Почати тестування?")) {
  function monthShow() {
    const numMonth = parseInt(prompt("введіть номер місяця", "2"));
    let season;
    switch (numMonth) {
      case 1:
        season = "January";
        break;
      case 2:
        season = "February";
        break;
      case 3:
        season = "March";
        break;
      case 4:
        season = "April";
        break;
      case 5:
        season = "May";
        break;
      case 6:
        season = "June";
        break;
      case 7:
        season = "July";
        break;
      case 8:
        season = "August";
        break;
      case 9:
        season = "September";
        break;
      case 10:
        season = "October";
        break;
      case 11:
        season = "November";
        break;
      case 12:
        season = "December";
        break;
      default:
        season = "Ой... такого номера місяця не існує";
    }
    return season;
  }

  document.write(monthShow());
}

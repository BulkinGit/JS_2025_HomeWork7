/*
0. Створити функцію, яка за номером місяця повертає пору року, до якої відноситься цей місяць.
Spring - весна
Summer - літо
Autumn: - осінь
Winter - зима
season
*/

if (confirm("Почати тестування?")) {
  function seasonShow() {
    let season;
    const numSeason = parseInt(prompt("введіть номер місяця", "2"));
    switch (numSeason) {
      case 12:
      case 1:
      case 2:
        season = "winter";
        break;
      case 3:
      case 4:
      case 5:
        season = "spring";
        break;
      case 6:
      case 7:
      case 8:
        season = "summer";
        break;
      case 9:
      case 10:
      case 11:
        season = "autumn";
        break;
      default:
        season = "Ой... такого номера місяця не існує";
    }
    return season;
  }

  document.write(seasonShow());
}

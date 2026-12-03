"use strict";

/* ==========================================================================
   Лабораторная работа № 13
   Кулинарная мастерская (вариант 6)
   Использование функций в сценариях на языке JavaScript
   Индивидуальное задание: количество порций × масса продукта,
   значение по умолчанию — 100 г.

   Сценарий создан копированием js/lab12.js (пункт 1) и переработкой:
   повторяющиеся проверка данных, вычисления и вывод вынесены в отдельные
   функции. Поведение каталога ЛР12 (добавление, удаление, поиск, сортировка,
   анализ числового массива и исследование операций) сохранено.
   ========================================================================== */

/* --------------------------------------------------------------------------
   Часть 1. Универсальные функции: проверка, вычисление, форматирование.
   К DOM не обращаются: одинаковые аргументы дают одинаковый результат,
   поэтому функции проверяются отдельно от страницы (пункт 10).
   -------------------------------------------------------------------------- */

// 1. Функция чтения и проверки числа (пункт 2).
// Получает строку аргументом, возвращает допустимое целое число в диапазоне
// [min, max] либо null. Пустая строка, нечисловое значение, дробное число
// и выход за диапазон дают null.
function readInteger13(raw, min, max) {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (trimmed === "") return null;
  const value = Number(trimmed);
  if (!Number.isInteger(value) || value < min || value > max) return null;
  return value;
}

// 2. Тематический расчёт варианта 6 (пункт 3): два параметра, второй имеет
// значение по умолчанию 100 г. Результат возвращается через return.
// Значение по умолчанию применяется, если аргумент не передан или равен
// undefined; null его не включает (проверяется в тестах ниже).
function calculateTotalMass13(portions, gramsPerPortion = 100) {
  return portions * gramsPerPortion;
}

// 3. Функция с rest-параметром (пункт 7): суммирование тематических показателей.
// В объявлении ...values собирает аргументы в массив (rest), а при вызове
// sum13(...array) та же запись раскрывает массив в аргументы (spread).
function sum13(...values) {
  return values.reduce((total, value) => total + value, 0);
}

// 4. Стрелочная функция (пункт 4): перевод граммов в килограммы.
// Тело-выражение возвращает значение неявно.
const gramsToKg13 = grams => grams / 1000;

// 5. Функциональное выражение (пункт 4): форматирование массы результата.
// Вызвать его можно только после инициализации const.
const formatMass13 = function (grams) {
  return `${grams} г (${gramsToKg13(grams).toFixed(2)} кг)`;
};

// 6. Пользовательские callback-функции для map() и filter() (пункт 8).
// Исходный массив не изменяют: возвращают новые значения, а не мутируют его.
const formatPortionLine13 = (grams, index) => `Порция ${index + 1}: ${grams} г`;
const formatCookingTime13 = (minutes, index) => `Блюдо ${index + 1}: ${minutes} мин.`;
const isHeavyPortion13 = grams => grams >= 250;

// 7. Фабрика счётчиков на замыкании (пункты 6 и 9).
// Каждый вызов создаёт отдельную локальную переменную count. Возвращённая
// функция сохраняет доступ к ней после завершения makeCounter13() — это
// и есть замыкание. Снаружи переменная count недоступна.
function makeCounter13() {
  let count = 0;
  return () => ++count;
}

// Счётчики создаются ОДИН раз до регистрации обработчиков (пункт 6).
// Если создавать счётчик внутри обработчика, он начинался бы заново.
const nextCalculation13 = makeCounter13();   // успешные расчёты формы ЛР13
const nextCatalogAction13 = makeCounter13(); // второй, независимый счётчик: действия каталога

// Последние возвращённые значения счётчиков для вывода на страницу.
// Прочитать count напрямую нельзя — только получить через вызов счётчика.
let successfulCalculations13 = 0;
let successfulCatalogActions13 = 0;

/* --------------------------------------------------------------------------
   Часть 2. Функции вывода (пункт 4): отделены от вычислений.
   -------------------------------------------------------------------------- */

// Вывод результата расчёта формы ЛР13.
function show13(text) {
  const resultNode = document.querySelector("#result13");
  if (resultNode) resultNode.textContent = text;
}

// Вывод сообщения каталога ЛР12. Заменяет повторяющиеся присваивания
// message12.textContent из исходного сценария lab12.js.
function setCatalogMessage13(text) {
  if (message12) message12.textContent = text;
}

// Вывод значений обоих счётчиков-замыканий на страницу (пункты 6 и 9).
function renderCounters13() {
  const calcCounterNode = document.querySelector("#calc-counter13");
  const catalogCounterNode = document.querySelector("#catalog-counter13");
  if (calcCounterNode) {
    calcCounterNode.textContent = `Счётчик расчётов формы (замыкание № 1): ${successfulCalculations13}`;
  }
  if (catalogCounterNode) {
    catalogCounterNode.textContent = `Счётчик действий каталога (замыкание № 2): ${successfulCatalogActions13}`;
  }
}

/* --------------------------------------------------------------------------
   Часть 3. Каталог рецептов ЛР12, переработанный в функции (пункт 1).
   Данные и поведение сохранены, повторяющиеся проверка и вывод вынесены.
   -------------------------------------------------------------------------- */

// Исходные массивы по варианту 6
const initialRecipesList = [
  "Омлет с зеленью",
  "Крем-суп из тыквы",
  "Салат из свежих овощей",
  "Яблочный пирог",
  "Брускетта с томатами",
  "Ягодный мусс"
];

// Рабочий массив рецептов в оперативной памяти
let recipes = [...initialRecipesList];

// Состояние сортировки (false = порядок добавления, true = по алфавиту)
let isSortedAZ = false;

// Числовой массив времени приготовления блюд в минутах
const cookingTimes = [15, 35, 10, 45, 12, 25];

// DOM-элементы управления списком рецептов
const form12 = document.querySelector("#form12");
const nameInput12 = document.querySelector("#name12");
const list12 = document.querySelector("#list12");
const search12 = document.querySelector("#search12");
const message12 = document.querySelector("#message12");
const removeLastBtn12 = document.querySelector("#remove-last12");
const removeIndexBtn12 = document.querySelector("#remove-index-btn12");
const deleteIndexInput12 = document.querySelector("#delete-index12");
const sortAZBtn12 = document.querySelector("#sort-az12");
const restoreOrderBtn12 = document.querySelector("#restore-order12");
const resetToInitialBtn12 = document.querySelector("#reset-initial12");

// Проверка названия рецепта вынесена из обработчика в отдельную функцию.
// Возвращает текст ошибки либо null, если название допустимо.
function getRecipeNameError13(name, list) {
  if (name === "") {
    return "Ошибка добавления: название рецепта не может быть пустым.";
  }
  if (list.includes(name)) {
    return `Ошибка: рецепт «${name}» уже есть в списке (дублирование запрещено).`;
  }
  return null;
}

// Функция отображения списка рецептов (рендер средствами DOM)
function renderRecipes13() {
  if (!list12) return;

  const query = search12 ? search12.value.trim().toLowerCase() : "";

  // 1. Фильтрация списка без учёта регистра (callback в filter)
  let displayed = recipes.filter(item => item.toLowerCase().includes(query));

  // 2. Сортировка копии по алфавиту через localeCompare
  if (isSortedAZ) {
    displayed = [...displayed].sort((a, b) => a.localeCompare(b, "ru"));
  }

  // Очистка и заполнение списка средствами DOM
  list12.replaceChildren();

  if (displayed.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "empty-list-item";
    emptyLi.textContent = "Рецепты не найдены.";
    list12.append(emptyLi);
  } else {
    displayed.forEach(recipeTitle => {
      const li = document.createElement("li");
      li.className = "recipe-list-item";

      const indexBadge = document.createElement("span");
      indexBadge.className = "item-badge";
      const realIndex = recipes.indexOf(recipeTitle);
      indexBadge.textContent = `[Индекс ${realIndex}]`;

      const titleSpan = document.createElement("span");
      titleSpan.className = "item-text";
      titleSpan.textContent = ` ${recipeTitle}`;

      li.append(indexBadge, titleSpan);
      list12.append(li);
    });
  }

  // Обновление информационного сообщения через функцию вывода
  if (recipes.length === 0) {
    setCatalogMessage13("Список рецептов пуст (длина массива: 0).");
  } else if (query !== "") {
    setCatalogMessage13(`Найдено рецептов: ${displayed.length} из ${recipes.length} (по запросу «${search12.value.trim()}»).`);
  } else {
    setCatalogMessage13(`Всего рецептов в мастерской: ${recipes.length} шт. ${isSortedAZ ? "(отсортировано А–Я)" : "(исходный порядок)"}`);
  }

  // Обновление максимального индекса в поле удаления
  if (deleteIndexInput12) {
    deleteIndexInput12.max = recipes.length > 0 ? String(recipes.length - 1) : "0";
  }
}

// Обработчик добавления элемента: проверка вынесена в getRecipeNameError13
if (form12 && nameInput12) {
  form12.addEventListener("submit", function (e) {
    e.preventDefault();
    const newName = nameInput12.value.trim();

    const nameError = getRecipeNameError13(newName, recipes);
    if (nameError !== null) {
      setCatalogMessage13(nameError);
      nameInput12.focus();
      return;
    }

    // Добавление в конец массива через push()
    recipes.push(newName);
    nameInput12.value = "";
    renderRecipes13();

    // Успешное действие каталога увеличивает второй счётчик-замыкание
    successfulCatalogActions13 = nextCatalogAction13();
    renderCounters13();
  });
}

// Удаление последнего элемента через pop()
if (removeLastBtn12) {
  removeLastBtn12.addEventListener("click", function () {
    if (recipes.length === 0) {
      setCatalogMessage13("Невозможно удалить: массив рецептов уже пуст.");
      return;
    }
    const removedItem = recipes.pop();
    renderRecipes13();
    setCatalogMessage13(`Удалён последний рецепт: «${removedItem}». Осталось в списке: ${recipes.length}.`);

    successfulCatalogActions13 = nextCatalogAction13();
    renderCounters13();
  });
}

// Удаление по индексу через splice(): проверка числа вынесена в readInteger13
if (removeIndexBtn12 && deleteIndexInput12) {
  removeIndexBtn12.addEventListener("click", function () {
    if (recipes.length === 0) {
      setCatalogMessage13("Ошибка удаления: массив рецептов пуст.");
      return;
    }

    const index = readInteger13(deleteIndexInput12.value, 0, recipes.length - 1);
    if (index === null) {
      setCatalogMessage13(`Ошибка: введите целое число индекса от 0 до ${recipes.length - 1}.`);
      deleteIndexInput12.focus();
      return;
    }

    const [deletedItem] = recipes.splice(index, 1);
    deleteIndexInput12.value = "";
    renderRecipes13();
    setCatalogMessage13(`Удалён рецепт с индексом [${index}]: «${deletedItem}». Осталось: ${recipes.length}.`);

    successfulCatalogActions13 = nextCatalogAction13();
    renderCounters13();
  });
}

// Поиск и фильтрация через input
if (search12) {
  search12.addEventListener("input", renderRecipes13);
}

// Сортировка по алфавиту и возврат к исходному порядку
if (sortAZBtn12) {
  sortAZBtn12.addEventListener("click", function () {
    isSortedAZ = true;
    renderRecipes13();
  });
}

if (restoreOrderBtn12) {
  restoreOrderBtn12.addEventListener("click", function () {
    isSortedAZ = false;
    renderRecipes13();
  });
}

// Полный сброс списка к первоначальным 6 рецептам
if (resetToInitialBtn12) {
  resetToInitialBtn12.addEventListener("click", function () {
    recipes = [...initialRecipesList];
    isSortedAZ = false;
    if (search12) search12.value = "";
    renderRecipes13();
    setCatalogMessage13("Список успешно сброшен к исходным 6 рецептам.");

    successfulCatalogActions13 = nextCatalogAction13();
    renderCounters13();
  });
}

// Первоначальный рендер списка и счётчиков
renderRecipes13();
renderCounters13();

/* --------------------------------------------------------------------------
   Часть 4. Форма тематического расчёта ЛР13 (пункты 3–6).
   В обработчике только получение данных, вызовы функций и выбор сообщения.
   -------------------------------------------------------------------------- */

const form13 = document.querySelector("#form13");
const countInput13 = document.querySelector("#count13");
const massInput13 = document.querySelector("#mass13");

if (form13 && countInput13 && massInput13) {
  form13.addEventListener("submit", event => {
    event.preventDefault();

    // Получение исходных данных из полей формы
    const rawCount = countInput13.value;
    const rawMass = massInput13.value;

    // Проверка данных отдельной функцией (без DOM внутри функции)
    const portions = readInteger13(rawCount, 1, 10);
    if (portions === null) {
      show13("Ошибка ввода: введите целое число порций от 1 до 10.");
      countInput13.focus();
      return; // ошибка не увеличивает счётчик успешных расчётов
    }

    // Масса необязательна: пустое поле включает значение по умолчанию 100 г
    let gramsPerPortion = 100;
    const massIsDefault = rawMass.trim() === "";
    if (!massIsDefault) {
      gramsPerPortion = readInteger13(rawMass, 10, 1000);
      if (gramsPerPortion === null) {
        show13("Ошибка ввода: масса одной порции — целое число от 10 до 1000 г, либо оставьте поле пустым для значения по умолчанию 100 г.");
        massInput13.focus();
        return; // ошибка не увеличивает счётчик успешных расчётов
      }
    }

    // Вычисление отдельной функцией со значением по умолчанию
    const totalGrams = calculateTotalMass13(portions, gramsPerPortion);

    // Массив масс порций для попорционного вывода и проверки суммой
    const portionMasses = Array.from({ length: portions }, () => gramsPerPortion);

    // Номер успешного расчёта из счётчика-замыкания (создан до обработчика)
    const calculationNumber = nextCalculation13();
    successfulCalculations13 = calculationNumber;

    // Форматирование и вывод отдельными функциями
    const lines = [
      "РАСЧЁТ МАССЫ ОСНОВНОГО ПРОДУКТА (ВАРИАНТ 6):",
      "----------------------------------------",
      `Количество порций: ${portions} шт.`,
      `Масса одной порции: ${gramsPerPortion} г${massIsDefault ? " (значение по умолчанию)" : ""}`,
      `Общая масса продукта: ${formatMass13(totalGrams)}`,
      "",
      "Попорционная раскладка (map с пользовательским callback):",
      ...portionMasses.map(formatPortionLine13),
      "",
      `Проверка rest-функцией со spread: sum13(...массив порций) = ${sum13(...portionMasses)} г`,
      `Расчёт № ${calculationNumber}`
    ];
    show13(lines.join("\n"));
    renderCounters13();
  });

  // Сброс формы очищает результат, но НЕ сбрасывает счётчик:
  // состояние замыкания сохраняется между действиями
  form13.addEventListener("reset", function () {
    setTimeout(function () {
      show13("Нажмите «Рассчитать массу» для формирования расчёта.");
    }, 0);
  });
}

/* --------------------------------------------------------------------------
   Часть 5. Анализ числового массива времени приготовления (ЛР12, пункт 1).
   Вычисления и вывод разделены; map использует пользовательский callback.
   -------------------------------------------------------------------------- */

function renderNumericTimesSummary13() {
  const timesOutput = document.querySelector("#times-summary12");
  if (!timesOutput) return;

  // Сумма через reduce() с начальным значением 0
  const sumMinutes = cookingTimes.reduce((accumulator, timeVal) => accumulator + timeVal, 0);

  // Среднее значение
  const avgMinutes = cookingTimes.length > 0
    ? (sumMinutes / cookingTimes.length).toFixed(1)
    : "нет данных";

  // Отсортированная копия по возрастанию (a - b)
  const sortedTimesAsc = [...cookingTimes].sort((a, b) => a - b);

  // Массив строк через map() с пользовательской callback-функцией (пункт 8)
  const formattedTimesList = cookingTimes.map(formatCookingTime13);

  // Поиск первого показателя выше среднего через find() и findIndex()
  const avgThreshold = Number(avgMinutes);
  const firstHigher = cookingTimes.find(timeVal => timeVal > avgThreshold);
  const firstHigherIdx = cookingTimes.findIndex(timeVal => timeVal > avgThreshold);

  let text = "СВОДНЫЙ АНАЛИЗ ЧИСЛОВОГО МАССИВА ВРЕМЕНИ ПРИГОТОВЛЕНИЯ:\n";
  text += "=========================================================\n";
  text += `Исходный массив [${cookingTimes.join(", ")}] (длина: ${cookingTimes.length} элементов)\n`;
  text += `Общее суммарное время (reduce): ${sumMinutes} мин. (${(sumMinutes / 60).toFixed(2)} ч.)\n`;
  text += `Среднее время приготовления: ${avgMinutes} мин.\n`;
  text += `Отсортированная копия по возрастанию: [${sortedTimesAsc.join(", ")}] мин.\n\n`;

  text += "Форматированный массив строк (метод map()):\n";
  formattedTimesList.forEach(line => {
    text += `  • ${line}\n`;
  });

  text += "\nПоиск первого блюда с временем выше среднего (find / findIndex):\n";
  if (firstHigher !== undefined) {
    text += `  Первое значение выше среднего (${avgMinutes} мин.): ${firstHigher} мин. (находится под индексом [${firstHigherIdx}])\n`;
  } else {
    text += "  Значений выше среднего не найдено.\n";
  }

  timesOutput.textContent = text;
}

renderNumericTimesSummary13();

/* --------------------------------------------------------------------------
   Часть 6. Исследование операций над массивами (ЛР12, пункт 1).
   Функция возвращает строку отчёта и не обращается к DOM.
   -------------------------------------------------------------------------- */

function runArrayMutationsResearch13() {
  const lines = [];
  lines.push("ИССЛЕДОВАНИЕ МЕТОДОВ МАССИВОВ И ОПЕРАЦИЙ (ЛР № 12):");
  lines.push("==================================================\n");

  let testArr = ["Омлет", "Суп", "Салат", "Пирог"];
  lines.push(`1. Исходный массив: [${testArr.join(", ")}], length = ${testArr.length}`);

  testArr.push("Десерт");
  lines.push(`2. После push("Десерт"): [${testArr.join(", ")}], length = ${testArr.length}`);

  const popped = testArr.pop();
  lines.push(`3. После pop() (удалён: "${popped}"): [${testArr.join(", ")}], length = ${testArr.length}`);

  testArr.unshift("Закуска");
  lines.push(`4. После unshift("Закуска"): [${testArr.join(", ")}], length = ${testArr.length}`);

  const shifted = testArr.shift();
  lines.push(`5. После shift() (удалён: "${shifted}"): [${testArr.join(", ")}], length = ${testArr.length}`);

  const sliced = testArr.slice(1, 3);
  lines.push(`6. slice(1, 3) возвращает: [${sliced.join(", ")}]; исходный массив не изменён: [${testArr.join(", ")}]`);

  const spliced = testArr.splice(1, 1, "Рагу");
  lines.push(`7. splice(1, 1, "Рагу") удалил: [${spliced.join(", ")}]; массив стал: [${testArr.join(", ")}], length = ${testArr.length}`);

  testArr.length = 2;
  lines.push(`8. После присваивания length = 2 (усечение хвоста): [${testArr.join(", ")}], length = ${testArr.length}`);

  delete testArr[0];
  lines.push(`9. После delete testArr[0]: позиция 0 удалена, но длина осталась length = ${testArr.length} (элемент 0 стал undefined/пустой)`);

  const demoArray = ["Омлет", "Суп", "Салат", "Пирог"];
  const [firstElement, ...remainingElements] = demoArray;
  lines.push(`\n10. Деструктуризация массива [${demoArray.join(", ")}]:`);
  lines.push(`    firstElement = "${firstElement}"`);
  lines.push(`    ...remainingElements = [${remainingElements.join(", ")}]`);

  return lines.join("\n");
}

const arrayResearchReport13 = runArrayMutationsResearch13();
console.log(arrayResearchReport13);

const toggleArrayResearchBtn = document.querySelector("#toggle-array-research-btn");
const arrayResearchPanel = document.querySelector("#array-research-panel");
const arrayResearchOutput = document.querySelector("#array-research-output");

if (arrayResearchOutput) {
  arrayResearchOutput.textContent = arrayResearchReport13;
}

if (toggleArrayResearchBtn && arrayResearchPanel) {
  toggleArrayResearchBtn.addEventListener("click", function () {
    const isHidden = arrayResearchPanel.hidden;
    arrayResearchPanel.hidden = !isHidden;
    toggleArrayResearchBtn.setAttribute("aria-expanded", String(isHidden));
    toggleArrayResearchBtn.textContent = isHidden
      ? "Скрыть результаты исследования массивов (пункт 9)"
      : "Показать результаты исследования массивов (пункт 9)";
  });
}

/* --------------------------------------------------------------------------
   Часть 7. Тесты вычислительных функций и исследование замыканий (пункты 2,
   3, 7, 8, 9, 10). Выполняются отдельно от формы и выводятся в консоль
   и в раскрывающийся блок страницы.
   -------------------------------------------------------------------------- */

// Сравнение результата с ожиданием: строка отчёта + console.assert
function check13(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.assert(ok, `Тест не пройден: ${label}`);
  return `   ${ok ? "OK  " : "FAIL"} ${label}: получено ${JSON.stringify(actual)}, ожидалось ${JSON.stringify(expected)}`;
}

// Демонстрация неверного размещения счётчика: создаётся внутри обработчика
// при каждом вызове, поэтому отсчёт каждый раз начинается заново.
function wrongCounterHandler13() {
  const innerCounter = makeCounter13();
  return innerCounter();
}

function runFunctionsResearch13() {
  const lines = [];
  lines.push("ИССЛЕДОВАНИЕ ФУНКЦИЙ И ЗАМЫКАНИЙ. ТЕСТЫ ВЫЧИСЛЕНИЙ (ЛР № 13):");
  lines.push("============================================================\n");

  // 1. Тесты функции чтения и проверки числа (пункт 2)
  lines.push("1. Тесты readInteger13(raw, min, max) — строка -> число или null (пункт 2):");
  lines.push(check13('readInteger13("5", 1, 10)', readInteger13("5", 1, 10), 5));
  lines.push(check13('readInteger13(" 7 ", 1, 10)', readInteger13(" 7 ", 1, 10), 7));
  lines.push(check13('readInteger13("10", 1, 10)', readInteger13("10", 1, 10), 10));
  lines.push(check13('readInteger13("", 1, 10)', readInteger13("", 1, 10), null));
  lines.push(check13('readInteger13("abc", 1, 10)', readInteger13("abc", 1, 10), null));
  lines.push(check13('readInteger13("3.5", 1, 10)', readInteger13("3.5", 1, 10), null));
  lines.push(check13('readInteger13("0", 1, 10)', readInteger13("0", 1, 10), null));
  lines.push(check13('readInteger13("11", 1, 10)', readInteger13("11", 1, 10), null));
  lines.push(check13('readInteger13("2", 0, 5)', readInteger13("2", 0, 5), 2));
  lines.push(check13('readInteger13("-2", 0, 5)', readInteger13("-2", 0, 5), null));

  // 2. Тесты тематического расчёта со значением по умолчанию (пункт 3)
  lines.push("\n2. Тесты calculateTotalMass13(portions, gramsPerPortion = 100) (пункт 3):");
  lines.push(check13("calculateTotalMass13(3)", calculateTotalMass13(3), 300));
  lines.push(check13("calculateTotalMass13(3, 250)", calculateTotalMass13(3, 250), 750));
  lines.push(check13("calculateTotalMass13(1, 100)", calculateTotalMass13(1, 100), 100));
  lines.push(check13("calculateTotalMass13(10, 1000)", calculateTotalMass13(10, 1000), 10000));
  lines.push(check13("calculateTotalMass13(2, undefined)", calculateTotalMass13(2, undefined), 200));
  lines.push(check13("calculateTotalMass13(2, null)", calculateTotalMass13(2, null), 0));
  lines.push("   Пояснение: undefined включает значение по умолчанию (200),");
  lines.push("   а null его не включает: 2 * null = 0.");

  // 3. Rest-параметр и spread (пункт 7)
  lines.push("\n3. Rest-параметр и spread в sum13(...values) (пункт 7):");
  lines.push(check13("sum13(10, 20, 30)", sum13(10, 20, 30), 60));
  lines.push(check13("sum13(...cookingTimes)", sum13(...cookingTimes), 142));
  lines.push(check13("sum13(...[100, 150, 250])", sum13(...[100, 150, 250]), 500));
  lines.push(check13("sum13()", sum13(), 0));
  lines.push("   Вызов с отдельными числами и вызов с массивом через spread");
  lines.push(`   дают одинаковый результат: cookingTimes = [${cookingTimes.join(", ")}].`);

  // 4. Пользовательские функции как callback в map() и filter() (пункт 8)
  lines.push("\n4. Пользовательские callback-функции в map() и filter() (пункт 8):");
  const sourceMasses13 = [100, 150, 250, 400];
  const before13 = JSON.stringify(sourceMasses13);
  const formattedMasses13 = sourceMasses13.map(formatPortionLine13);
  const heavyMasses13 = sourceMasses13.filter(isHeavyPortion13);
  const after13 = JSON.stringify(sourceMasses13);
  lines.push(`   Исходный массив до: ${before13}`);
  lines.push(`   map(formatPortionLine13): ${JSON.stringify(formattedMasses13)}`);
  lines.push(`   filter(isHeavyPortion13): ${JSON.stringify(heavyMasses13)}`);
  lines.push(`   Исходный массив после: ${after13}`);
  lines.push(check13("исходный массив не изменён", before13 === after13, true));

  // 5. Независимость счётчиков-замыканий (пункт 9)
  lines.push("\n5. Независимость двух счётчиков-замыканий (пункт 9):");
  const demoCounterA13 = makeCounter13();
  const demoCounterB13 = makeCounter13();
  const a1 = demoCounterA13();
  const a2 = demoCounterA13();
  const b1 = demoCounterB13();
  const a3 = demoCounterA13();
  const b2 = demoCounterB13();
  lines.push(`   Счётчик A: ${a1}, ${a2}, ${a3}`);
  lines.push(`   Счётчик B: ${b1}, ${b2}`);
  lines.push(check13("счётчики независимы", [a1, a2, a3, b1, b2], [1, 2, 3, 1, 2]));
  lines.push(`   Счётчик внутри обработчика (неверно): ${wrongCounterHandler13()}, ${wrongCounterHandler13()} — каждый раз начинается с 1.`);
  lines.push("   Вывод: каждый вызов makeCounter13() создаёт отдельную переменную count,");
  lines.push("   поэтому счётчики не влияют друг на друга. Счётчик формы создаётся");
  lines.push("   один раз до регистрации обработчика и сохраняет состояние.");

  // 6. Доступность локальной переменной замыкания снаружи (пункт 9)
  lines.push("\n6. Доступность локальной переменной count снаружи функции (пункт 9):");
  const typeofResult13 = typeof count;
  let directAccessResult13;
  try {
    directAccessResult13 = String(count);
  } catch (error) {
    directAccessResult13 = `${error.name}: ${error.message}`;
  }
  lines.push(`   typeof count -> ${JSON.stringify(typeofResult13)} (без ошибки)`);
  lines.push(`   прямое обращение к count -> ${directAccessResult13}`);
  lines.push("   Вывод: локальная переменная count существует только в лексическом");
  lines.push("   окружении makeCounter13(). Снаружи она недоступна: typeof даёт");
  lines.push('   "undefined", а прямое обращение вызывает ReferenceError. Внешний код');
  lines.push("   получает значение только через вызов возвращённой функции (return).");

  // 7. Способы создания функций и hoisting (пункт 4)
  lines.push("\n7. Function declaration, функциональное выражение, стрелочная функция (пункт 4):");
  lines.push(`   formatMass13(300) -> ${JSON.stringify(formatMass13(300))} (функциональное выражение)`);
  lines.push(`   gramsToKg13(300) -> ${gramsToKg13(300)} (стрелочная функция, неявный return)`);
  lines.push(`   hoistingSample13() -> ${JSON.stringify(hoistingSample13())}`);
  lines.push("   Function declaration вызвана до строки своего объявления в тексте");
  lines.push("   файла и доступна благодаря hoisting; const-выражение formatMass13");
  lines.push("   можно вызвать только после инициализации.");

  return lines.join("\n");
}

// Демонстрация hoisting: объявление расположено после строки вызова выше.
function hoistingSample13() {
  return "Function declaration доступна до строки объявления (hoisting)";
}

const functionsResearchReport13 = runFunctionsResearch13();
console.log(functionsResearchReport13);

const toggleFunctionsResearchBtn = document.querySelector("#toggle-functions-research-btn");
const functionsResearchPanel = document.querySelector("#functions-research-panel");
const functionsResearchOutput = document.querySelector("#functions-research-output");

if (functionsResearchOutput) {
  functionsResearchOutput.textContent = functionsResearchReport13;
}

if (toggleFunctionsResearchBtn && functionsResearchPanel) {
  toggleFunctionsResearchBtn.addEventListener("click", function () {
    const isHidden = functionsResearchPanel.hidden;
    functionsResearchPanel.hidden = !isHidden;
    toggleFunctionsResearchBtn.setAttribute("aria-expanded", String(isHidden));
    toggleFunctionsResearchBtn.textContent = isHidden
      ? "Скрыть результаты исследования функций и тесты (пункты 2–10)"
      : "Показать результаты исследования функций и тесты (пункты 2–10)";
  });
}

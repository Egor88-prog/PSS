"use strict";

/* ==========================================================================
   Лабораторная работа № 12
   Кулинарная мастерская (вариант 6)
   Работа с массивами данных в JavaScript: методы, поиск, фильтрация, сортировка
   Индивидуальное задание: Рецепты / время приготовления, мин.
   ========================================================================== */

// 1. Исходные массивы по варианту 6
const initialRecipesList = [
  "Омлет с зеленью",
  "Крем-суп из тыквы",
  "Салат из свежих овощей",
  "Яблочный пирог",
  "Брускетта с томатами",
  "Ягодный мусс"
];

// Рабочий массив рецептов в оперативной памяти (пункты 1–6)
let recipes = [...initialRecipesList];

// Состояние сортировки (false = порядок добавления, true = по алфавиту)
let isSortedAZ = false;

// Числовой массив времени приготовления блюд в минутах (пункты 7 и 8)
const cookingTimes = [15, 35, 10, 45, 12, 25];

// 2. DOM-элементы управления списком рецептов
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

// Функция отображения списка рецептов (рендер средствами DOM)
function renderRecipes() {
  if (!list12) return;

  const query = search12 ? search12.value.trim().toLowerCase() : "";

  // 1. Фильтрация списка без учёта регистра (пункт 5)
  let displayed = recipes.filter(item => item.toLowerCase().includes(query));

  // 2. Сортировка копии по алфавиту через localeCompare (пункт 6)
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
      // Исходный индекс элемента в основном массиве
      const realIndex = recipes.indexOf(recipeTitle);
      indexBadge.textContent = `[Индекс ${realIndex}]`;

      const titleSpan = document.createElement("span");
      titleSpan.className = "item-text";
      titleSpan.textContent = ` ${recipeTitle}`;

      li.append(indexBadge, titleSpan);
      list12.append(li);
    });
  }

  // Обновление счётчика и информационного сообщения
  if (message12) {
    if (recipes.length === 0) {
      message12.textContent = "Список рецептов пуст (длина массива: 0).";
    } else if (query !== "") {
      message12.textContent = `Найдено рецептов: ${displayed.length} из ${recipes.length} (по запросу «${search12.value.trim()}»).`;
    } else {
      message12.textContent = `Всего рецептов в мастерской: ${recipes.length} шт. ${isSortedAZ ? "(отсортировано А–Я)" : "(исходный порядок)"}`;
    }
  }

  // Обновление максимального индекса в поле удаления
  if (deleteIndexInput12) {
    deleteIndexInput12.max = recipes.length > 0 ? String(recipes.length - 1) : "0";
  }
}

// 3. Обработчик добавления элемента (пункт 3)
if (form12 && nameInput12) {
  form12.addEventListener("submit", function (e) {
    e.preventDefault();
    const newName = nameInput12.value.trim();

    // Проверка на пустое значение
    if (newName === "") {
      if (message12) {
        message12.textContent = "Ошибка добавления: название рецепта не может быть пустым.";
      }
      nameInput12.focus();
      return;
    }

    // Запрет точного повтора через includes() (пункт 3)
    if (recipes.includes(newName)) {
      if (message12) {
        message12.textContent = `Ошибка: рецепт «${newName}» уже есть в списке (дублирование запрещено).`;
      }
      nameInput12.focus();
      return;
    }

    // Добавление в конец массива через push()
    recipes.push(newName);
    nameInput12.value = "";
    renderRecipes();
  });
}

// 4. Удаление последнего элемента через pop() (пункт 4)
if (removeLastBtn12) {
  removeLastBtn12.addEventListener("click", function () {
    if (recipes.length === 0) {
      if (message12) {
        message12.textContent = "Невозможно удалить: массив рецептов уже пуст.";
      }
      return;
    }
    const removedItem = recipes.pop();
    renderRecipes();
    if (message12) {
      message12.textContent = `Удалён последний рецепт: «${removedItem}». Осталось в списке: ${recipes.length}.`;
    }
  });
}

// 5. Удаление по индексу через splice() (пункт 4)
if (removeIndexBtn12 && deleteIndexInput12) {
  removeIndexBtn12.addEventListener("click", function () {
    if (recipes.length === 0) {
      if (message12) {
        message12.textContent = "Ошибка удаления: массив рецептов пуст.";
      }
      return;
    }

    const rawIdx = deleteIndexInput12.value.trim();
    const index = Number(rawIdx);

    if (rawIdx === "" || !Number.isInteger(index) || index < 0 || index >= recipes.length) {
      if (message12) {
        message12.textContent = `Ошибка: введите целое число индекса от 0 до ${recipes.length - 1}.`;
      }
      deleteIndexInput12.focus();
      return;
    }

    // Удаление 1 элемента по индексу через splice()
    const [deletedItem] = recipes.splice(index, 1);
    deleteIndexInput12.value = "";
    renderRecipes();
    if (message12) {
      message12.textContent = `Удалён рецепт с индексом [${index}]: «${deletedItem}». Осталось: ${recipes.length}.`;
    }
  });
}

// 6. Поиск и фильтрация через input (пункт 5)
if (search12) {
  search12.addEventListener("input", renderRecipes);
}

// 7. Сортировка по алфавиту и возврат к исходному порядку (пункт 6)
if (sortAZBtn12) {
  sortAZBtn12.addEventListener("click", function () {
    isSortedAZ = true;
    renderRecipes();
  });
}

if (restoreOrderBtn12) {
  restoreOrderBtn12.addEventListener("click", function () {
    isSortedAZ = false;
    renderRecipes();
  });
}

// Кнопка полного сброса списка к первоначальным 6 рецептам
const resetToInitialBtn12 = document.querySelector("#reset-initial12");
if (resetToInitialBtn12) {
  resetToInitialBtn12.addEventListener("click", function () {
    recipes = [...initialRecipesList];
    isSortedAZ = false;
    if (search12) search12.value = "";
    renderRecipes();
    if (message12) {
      message12.textContent = "Список успешно сброшен к исходным 6 рецептам.";
    }
  });
}

// Первоначальный рендер списка
renderRecipes();

// 8. Обработка числового массива времени приготовления (пункты 7 и 8)
function renderNumericTimesSummary() {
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

  // Массив строк через map() с единицами измерения
  const formattedTimesList = cookingTimes.map((timeVal, idx) => `Блюдо ${idx + 1}: ${timeVal} мин.`);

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

renderNumericTimesSummary();

// 9. Исследовательский фрагмент: операции над массивом (пункт 9)
function runArrayMutationsResearch() {
  const lines = [];
  lines.push("ИССЛЕДОВАНИЕ МЕТОДОВ МАССИВОВ И ОПЕРАЦИЙ (ЛР № 12):");
  lines.push("==================================================\n");

  let testArr = ["Омлет", "Суп", "Салат", "Пирог"];
  lines.push(`1. Исходный массив: [${testArr.join(", ")}], length = ${testArr.length}`);

  // push
  testArr.push("Десерт");
  lines.push(`2. После push("Десерт"): [${testArr.join(", ")}], length = ${testArr.length}`);

  // pop
  const popped = testArr.pop();
  lines.push(`3. После pop() (удалён: "${popped}"): [${testArr.join(", ")}], length = ${testArr.length}`);

  // unshift
  testArr.unshift("Закуска");
  lines.push(`4. После unshift("Закуска"): [${testArr.join(", ")}], length = ${testArr.length}`);

  // shift
  const shifted = testArr.shift();
  lines.push(`5. После shift() (удалён: "${shifted}"): [${testArr.join(", ")}], length = ${testArr.length}`);

  // slice
  const sliced = testArr.slice(1, 3);
  lines.push(`6. slice(1, 3) возвращает: [${sliced.join(", ")}]; исходный массив не изменён: [${testArr.join(", ")}]`);

  // splice
  const spliced = testArr.splice(1, 1, "Рагу");
  lines.push(`7. splice(1, 1, "Рагу") удалил: [${spliced.join(", ")}]; массив стал: [${testArr.join(", ")}], length = ${testArr.length}`);

  // length truncation
  testArr.length = 2;
  lines.push(`8. После присваивания length = 2 (усечение хвоста): [${testArr.join(", ")}], length = ${testArr.length}`);

  // delete
  delete testArr[0];
  lines.push(`9. После delete testArr[0]: позиция 0 удалена, но длина осталась length = ${testArr.length} (элемент 0 стал undefined/пустой)`);

  // destructuring
  const demoArray = ["Омлет", "Суп", "Салат", "Пирог"];
  const [firstElement, ...remainingElements] = demoArray;
  lines.push(`\n10. Деструктуризация массива [${demoArray.join(", ")}]:`);
  lines.push(`    firstElement = "${firstElement}"`);
  lines.push(`    ...remainingElements = [${remainingElements.join(", ")}]`);

  return lines.join("\n");
}

const arrayResearchReport = runArrayMutationsResearch();
console.log(arrayResearchReport);

// Вывод в раскрывающийся блок исследования массивов на странице
const toggleArrayResearchBtn = document.querySelector("#toggle-array-research-btn");
const arrayResearchPanel = document.querySelector("#array-research-panel");
const arrayResearchOutput = document.querySelector("#array-research-output");

if (arrayResearchOutput) {
  arrayResearchOutput.textContent = arrayResearchReport;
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

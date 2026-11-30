"use strict";

/* ==========================================================================
   Лабораторная работа № 11
   Кулинарная мастерская (вариант 6)
   Использование стандартных типов JavaScript: примитивы, объекты, коллекции
   ========================================================================== */

// 1. Коллекции данных (пункты 7 и 8, вариант 6)
// Массив из 5 тематических меток кухни с повторами (пункт 7)
const rawCuisineTags = ["выпечка", "салат", "завтрак", "выпечка", "десерт"];
const uniqueCuisineTags = new Set(rawCuisineTags);

// Map с тремя тематическими кодами и подписями кухни (пункт 8)
const cuisineCodesMap = new Map([
  ["ru", "Традиционная русская кухня (сезонные домашние рецепты)"],
  ["fr", "Французская кулинарная классика (омлеты, соусы, десерты)"],
  ["it", "Итальянская и средиземноморская кухня (паста, салаты, травы)"]
]);

// WeakMap и WeakSet для связывания объекта блюда с заметкой (пункт 8)
const featuredDishObject = { id: 601, title: "Омлет с зеленью и сыром" };
const dishNotesWeakMap = new WeakMap();
const inspectedDishesWeakSet = new WeakSet();

dishNotesWeakMap.set(featuredDishObject, "Фирменное блюдо первого вводного занятия мастерской");
inspectedDishesWeakSet.add(featuredDishObject);

// BigInt: создание большого идентификатора заказа из строки (пункт 9)
const masterOrderIdBigInt = BigInt("9007199254740993042");

// Демонстрация копирования примитива vs копирования ссылки объекта (пункт 9)
let primitiveA = 100;
let primitiveB = primitiveA;
primitiveB = 250; // primitiveA остаётся 100

const chefProfileA = { name: "Ирина Соколова", experienceYears: 12 };
const chefProfileB = chefProfileA;
chefProfileB.experienceYears = 13; // chefProfileA.experienceYears также стал 13 (ссылка)

// 2. Обработка формы тематической записи (пункты 2–4, Вариант 6)
const form11 = document.querySelector("#form11");
const titleInput11 = document.querySelector("#title11");
const valueInput11 = document.querySelector("#value11");
const activeCheckbox11 = document.querySelector("#active11");
const cuisineSelect11 = document.querySelector("#cuisineCode11");
const result11 = document.querySelector("#result11");

if (form11 && titleInput11 && valueInput11 && activeCheckbox11 && result11) {
  form11.addEventListener("submit", function (event) {
    event.preventDefault();

    // Пункт 3: получение строки и логического значения
    const title = titleInput11.value.trim();
    const rawValue = valueInput11.value.trim();

    // Пункт 4: явное преобразование числа, проверка пустой строки, конечности и диапазона 0–1000
    const massValue = Number(rawValue);
    const isActive = activeCheckbox11.checked;
    const selectedCuisineCode = cuisineSelect11 ? cuisineSelect11.value : "ru";
    const cuisineDescription = cuisineCodesMap.get(selectedCuisineCode) || "Не указано";

    if (
      title === "" ||
      rawValue === "" ||
      !Number.isFinite(massValue) ||
      massValue < 0 ||
      massValue > 1000
    ) {
      result11.textContent = "Ошибка ввода: укажите название блюда и массу порции числом от 0 до 1000 г.";
      if (title === "") {
        titleInput11.focus();
      } else {
        valueInput11.focus();
      }
      return;
    }

    // Форматирование и вывод результата
    let output = "ДАННЫЕ БЛЮДА МАСТЕРСКОЙ (ЛР № 11):\n";
    output += "========================================\n";
    output += `Название блюда: «${title}»\n`;
    output += `Масса порции: ${massValue.toFixed(2)} г (${(massValue / 1000).toFixed(3)} кг)\n`;
    output += `Доступность записи на мастер-класс: ${isActive ? "Да (открыта)" : "Нет (мест нет)"}\n`;
    output += `Направление кухни (из Map): ${cuisineDescription}\n\n`;

    output += "ПРОВЕРКА ТИПОВ ДАННЫХ (typeof):\n";
    output += `  typeof title: ${typeof title}\n`;
    output += `  typeof massValue: ${typeof massValue}\n`;
    output += `  typeof isActive: ${typeof isActive}\n\n`;

    output += "КОЛЛЕКЦИИ (Array и Set):\n";
    output += `  Исходный массив меток (Array, длина ${rawCuisineTags.length}): [${rawCuisineTags.join(", ")}]\n`;
    output += `  Уникальные метки (Set, размер ${uniqueCuisineTags.size}): [${Array.from(uniqueCuisineTags).join(", ")}]\n\n`;

    output += "СВЯЗАННЫЕ ДАННЫЕ (BigInt, WeakMap, WeakSet):\n";
    output += `  Уникальный номер заказа (BigInt): ${masterOrderIdBigInt.toString()}n\n`;
    output += `  Заметка из WeakMap: «${dishNotesWeakMap.get(featuredDishObject)}»\n`;
    output += `  Проверено в WeakSet: ${inspectedDishesWeakSet.has(featuredDishObject) ? "Да" : "Нет"}\n`;

    result11.textContent = output;
  });

  form11.addEventListener("reset", function () {
    setTimeout(function () {
      result11.textContent = "Нажмите «Показать данные блюда» для вывода параметров и типов.";
    }, 0);
  });
}

// 3. Исследовательский фрагмент: 8 типов данных и преобразования (пункты 5, 6, 9)
function runTypesResearch() {
  const reportLines = [];
  reportLines.push("ИССЛЕДОВАНИЕ СТАНДАРТНЫХ ТИПОВ JAVASCRIPT (ЛР № 11):");
  reportLines.push("==================================================\n");

  // Пункт 5: 8 типов данных JavaScript
  reportLines.push("1. Восемь типов данных JavaScript и результаты typeof:");
  const sampleValues = [
    { name: "string", val: "Кулинарная мастерская" },
    { name: "number", val: 250.5 },
    { name: "boolean", val: true },
    { name: "undefined", val: undefined },
    { name: "null", val: null },
    { name: "bigint", val: 9007199254740993042n },
    { name: "symbol", val: Symbol("recipeId") },
    { name: "object", val: { dish: "Омлет" } }
  ];

  sampleValues.forEach(item => {
    reportLines.push(`   Тип ${item.name}: значение = ${String(item.val)}, typeof = "${typeof item.val}"`);
  });

  reportLines.push(`   Особенность typeof null: "${typeof null}" (историческая особенность JS)`);
  reportLines.push(`   Проверка массива [1, 2, 3]: Array.isArray() = ${Array.isArray([1, 2, 3])}, typeof = "${typeof [1, 2, 3]}"`);
  reportLines.push(`   Проверка функции: typeof (() => {}) = "${typeof (() => {})}"\n`);

  // Пункт 6: Исследование выражений и преобразований типов
  reportLines.push("2. Исследование выражений и преобразований типов (пункт 6):");
  const expressions = [
    { expr: '"5" + 2', val: "5" + 2 },
    { expr: '"5" - 2', val: "5" - 2 },
    { expr: 'Boolean("0")', val: Boolean("0") },
    { expr: "Boolean(0)", val: Boolean(0) },
    { expr: 'Number("")', val: Number("") },
    { expr: 'Number("пять")', val: Number("пять") },
    { expr: '5 == "5"', val: 5 == "5" },
    { expr: '5 === "5"', val: 5 === "5" }
  ];

  expressions.forEach(item => {
    reportLines.push(`   ${item.expr.padEnd(16)} -> значение: ${String(item.val).padEnd(8)} (тип: ${typeof item.val})`);
  });

  // Пункт 9: Примитивы vs Объекты
  reportLines.push("\n3. Сравнение примитивов и объектов при присваивании:");
  reportLines.push(`   Примитив: A=100, B=A, затем B=250 -> A остался ${primitiveA}, B стал ${primitiveB} (копирование по значению)`);
  reportLines.push(`   Объект: chefA.exp=12, chefB=chefA, chefB.exp=13 -> chefA.exp стал ${chefProfileA.experienceYears} (копирование ссылки)`);
  reportLines.push(`   BigInt из строки: ${masterOrderIdBigInt.toString()}n (без потери точности для чисел > 2^53 - 1)`);

  return reportLines.join("\n");
}

const typesResearchReport = runTypesResearch();
console.log(typesResearchReport);

// Вывод в раскрывающийся блок исследования типов на странице
const toggleTypesResearchBtn = document.querySelector("#toggle-types-research-btn");
const typesResearchPanel = document.querySelector("#types-research-panel");
const typesResearchOutput = document.querySelector("#types-research-output");

if (typesResearchOutput) {
  typesResearchOutput.textContent = typesResearchReport;
}

if (toggleTypesResearchBtn && typesResearchPanel) {
  toggleTypesResearchBtn.addEventListener("click", function () {
    const isHidden = typesResearchPanel.hidden;
    typesResearchPanel.hidden = !isHidden;
    toggleTypesResearchBtn.setAttribute("aria-expanded", String(isHidden));
    toggleTypesResearchBtn.textContent = isHidden
      ? "Скрыть результаты исследования типов (пункты 5–9)"
      : "Показать результаты исследования типов (пункты 5–9)";
  });
}

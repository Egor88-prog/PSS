"use strict";

/* ==========================================================================
   Лабораторная работа № 10
   Кулинарная мастерская (вариант 6)
   Управляющие конструкции в JavaScript: ветвления, switch, циклы
   ========================================================================== */

// 1. Форма расчёта раскладки продуктов на порции (пункты 2–6, Вариант 6)
const form10 = document.querySelector("#form10");
const countInput10 = document.querySelector("#count10");
const modeSelect10 = document.querySelector("#mode10");
const result10 = document.querySelector("#result10");

if (form10 && countInput10 && modeSelect10 && result10) {
  form10.addEventListener("submit", function (event) {
    event.preventDefault();

    // Пункт 3: проверка пустого значения, целого типа числа и диапазона
    const rawValue = countInput10.value.trim();
    const count = Number(rawValue);

    if (rawValue === "" || !Number.isInteger(count) || count < 1 || count > 10) {
      result10.textContent = "Ошибка ввода: введите целое число порций от 1 до 10.";
      countInput10.focus();
      return;
    }

    // Пункт 4: выбор режима через switch минимум с 3 режимами и веткой default
    let gramsPerPortion;
    let modeLabel;
    switch (modeSelect10.value) {
      case "small":
        gramsPerPortion = 150;
        modeLabel = "Малый размер (150 г / порция)";
        break;
      case "regular":
        gramsPerPortion = 250;
        modeLabel = "Обычный размер (250 г / порция)";
        break;
      case "large":
        gramsPerPortion = 400;
        modeLabel = "Большой размер (400 г / порция)";
        break;
      default:
        result10.textContent = "Ошибка: выбран неизвестный режим размера порции.";
        return;
    }

    // Пункт 5: расчёт общего результата и определение характеристики через if — else if — else
    const totalGrams = count * gramsPerPortion;
    let category;
    if (count >= 1 && count <= 3) {
      category = "Малая группа (1–3 порции: приготовление за индивидуальным рабочим местом)";
    } else if (count >= 4 && count <= 7) {
      category = "Средняя группа (4–7 порций: совместная работа за парным поварским столом)";
    } else {
      category = "Большая группа (8–10 порций: полное задействование кулинарного модуля)";
    }

    // Пункт 6: формирование нумерованного текстового списка циклом for
    let output = "ИТОГОВЫЙ РАСЧЁТ РАСКЛАДКИ ПРОДУКТОВ:\n";
    output += "----------------------------------------\n";
    output += `Количество порций: ${count} шт.\n`;
    output += `Размер одной порции: ${modeLabel}\n`;
    output += `Категория группы: ${category}\n`;
    output += `Общая потребность продукта: ${totalGrams} г (${(totalGrams / 1000).toFixed(2)} кг)\n\n`;
    output += "Попорционная раскладка основного продукта:\n";

    for (let i = 1; i <= count; i++) {
      output += `  Порция ${i}: ${gramsPerPortion} г (накопленный вес: ${i * gramsPerPortion} г)\n`;
    }

    // Замена предыдущего результата
    result10.textContent = output;
  });

  form10.addEventListener("reset", function () {
    setTimeout(function () {
      result10.textContent = "Нажмите «Рассчитать раскладку» для формирования расчёта.";
    }, 0);
  });
}

// 2. Исследовательский фрагмент: изучение циклов for, while, do…while, break и continue (пункты 7 и 8)
function executeLoopResearch() {
  let report = "ИССЛЕДОВАНИЕ УПРАВЛЯЮЩИХ КОНСТРУКЦИЙ И ЦИКЛОВ (ЛР № 10):\n";
  report += "========================================================\n\n";

  // Пункт 7: получение суммы от 1 до n через while и for для n = 1, 3, 10
  report += "1. Сравнение циклов for и while (сумма от 1 до n):\n";
  const testValues = [1, 3, 10];

  for (let idx = 0; idx < testValues.length; idx++) {
    const n = testValues[idx];

    // Сумма через for
    let sumFor = 0;
    for (let i = 1; i <= n; i++) {
      sumFor += i;
    }

    // Сумма через while
    let sumWhile = 0;
    let current = 1;
    while (current <= n) {
      sumWhile += current;
      current++;
    }

    report += `   n = ${n}: sum(for) = ${sumFor}, sum(while) = ${sumWhile} -> результаты ${sumFor === sumWhile ? "совпадают" : "различаются"}\n`;
  }

  // Пункт 8a: проверка do…while с изначально ложным условием и сравнение с while
  report += "\n2. Сравнение do…while и while с изначально ложным условием:\n";
  let countDoWhile = 0;
  do {
    countDoWhile++;
  } while (false);

  let countWhile = 0;
  while (false) {
    countWhile++;
  }

  report += `   do…while (условие false): выполнено итераций = ${countDoWhile} (тело выполняется минимум 1 раз)\n`;
  report += `   while    (условие false): выполнено итераций = ${countWhile} (проверка до входа в тело, 0 итераций)\n`;

  // Пункт 8b: пример с break и continue
  report += "\n3. Работа операторов break и continue (цикл от 1 до 6, пропуск i === 2, выход при i > 4):\n";
  const collectedValues = [];
  for (let i = 1; i <= 6; i++) {
    if (i === 2) {
      continue; // Пропускаем число 2
    }
    if (i > 4) {
      break; // Прерываем цикл, когда i превышает 4
    }
    collectedValues.push(i);
  }

  report += `   Выведенные значения: ${collectedValues.join(", ")} (ожидалось: 1, 3, 4)\n`;

  return report;
}

// Запуск исследования и вывод в консоль браузера
const researchReport = executeLoopResearch();
console.log(researchReport);

// Вывод в интерфейс страницы
const toggleResearchBtn = document.querySelector("#toggle-research-btn");
const researchPanel = document.querySelector("#research-panel");
const researchOutput = document.querySelector("#research-output");

if (researchOutput) {
  researchOutput.textContent = researchReport;
}

if (toggleResearchBtn && researchPanel) {
  toggleResearchBtn.addEventListener("click", function () {
    const isHidden = researchPanel.hidden;
    researchPanel.hidden = !isHidden;
    toggleResearchBtn.setAttribute("aria-expanded", String(isHidden));
    toggleResearchBtn.textContent = isHidden
      ? "Скрыть результаты исследования циклов (пункты 7–8)"
      : "Показать результаты исследования циклов (пункты 7–8)";
  });
}

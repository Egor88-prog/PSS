/* ==========================================================================
   js/ui.js — модуль интерфейса (ЛР № 17)
   Кулинарная мастерская (вариант 6)

   Отображение списков, карточек, описаний и отчётов исследований.
   Экспорт по умолчанию — функция отображения (по примеру задания):
   принимает корневой элемент и объекты с методом describe().
   Именованные экспорты — остальные функции отображения.
   Модули работают в строгом режиме; верхнеуровневые переменные модуля
   не становятся свойствами window.
   ========================================================================== */

import { Lesson15, MasterClass15 } from "./model.js";

// Экспорт по умолчанию: функция отображения (единственная в модуле).
// Пункт 3 задания: экспорт по умолчанию используется для функции отображения.
export default function render(root, items) {
  if (!root) return;
  const nodes = items.map(item => {
    const li = document.createElement("li");
    li.textContent = item.describe();
    return li;
  });
  root.replaceChildren(...nodes);
}

// Вспомогательный вывод текущего состояния занятий в список-демонстрацию
// связки data → model → ui (<ul id="list17">).
export function renderList17(items) {
  render(document.querySelector("#list17"), items);
}

/* --------------------------------------------------------------------------
   Карточки и описания занятий (работа № 15).
   -------------------------------------------------------------------------- */

// Описания объектов в <pre id="classes15"> (по примеру задания).
export function renderDescriptions15(items) {
  const output = document.querySelector("#classes15");
  if (!output) return;
  output.textContent = items.map(item => item.describe()).join("\n");
}

// Карточки с кнопками действия. Обработчик через обёртку () => item.reserve()
// сохраняет this объекта; ресурс уменьшается только при положительном остатке.
export function renderCards15(items) {
  const container = document.querySelector("#cards15");
  if (!container) return;
  container.replaceChildren();

  items.forEach((item, index) => {
    const article = document.createElement("article");
    article.className = "card effect-card";
    article.id = `card15-${index}`;

    const heading = document.createElement("h3");
    heading.textContent = item.title;

    const typeLine = document.createElement("p");
    const typeBadge = document.createElement("span");
    typeBadge.className = "item-badge";
    typeBadge.textContent = item instanceof MasterClass15
      ? `наследник MasterClass15 (кухня: ${item.cuisine})`
      : "базовый класс Lesson15";
    typeLine.append(typeBadge);

    const description = document.createElement("p");
    description.textContent = item.describe();

    const controls = document.createElement("div");
    controls.className = "array-controls";

    const reserveBtn = document.createElement("button");
    reserveBtn.type = "button";
    reserveBtn.id = `reserve15-${index}`;
    reserveBtn.className = "btn btn-secondary";
    reserveBtn.textContent = "Забронировать 1 место";

    // Обёртка: метод вызывается на своём экземпляре; после бронирования
    // обновляются карточки, описания и список-демонстрация модулей.
    reserveBtn.addEventListener("click", () => {
      const ok = item.reserve();
      renderCards15(items);
      renderDescriptions15(items);
      renderList17(items);
      const msgNode = document.querySelector(`#card-message15-${index}`);
      if (msgNode) {
        msgNode.textContent = ok
          ? `Место забронировано. Осталось: ${item.places}.`
          : "Свободных мест нет: ресурс не изменён.";
      }
    });

    controls.append(reserveBtn);

    const cardMessage = document.createElement("p");
    cardMessage.id = `card-message15-${index}`;
    cardMessage.className = "live-preview";
    cardMessage.setAttribute("aria-live", "polite");
    cardMessage.textContent = "Нажмите кнопку, чтобы уменьшить число свободных мест.";

    article.append(heading, typeLine, description, controls, cardMessage);
    container.append(article);
  });
}


/* --------------------------------------------------------------------------
   Исследование классов и прототипов (работа № 15, пункты 6–8).
   -------------------------------------------------------------------------- */

// Сравнение результата с ожиданием: строка отчёта + console.assert.
function check15(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.assert(ok, `Тест не пройден: ${label}`);
  return `   ${ok ? "OK  " : "FAIL"} ${label}: получено ${JSON.stringify(actual)}, ожидалось ${JSON.stringify(expected)}`;
}

// Возвращает имя ошибки конструктора либо null, если ошибки не было.
function creationError15(factoryCall) {
  try {
    factoryCall();
    return null;
  } catch (error) {
    return error.constructor.name;
  }
}

export function runClassesResearch15(items) {
  const lines = [];
  lines.push("ИССЛЕДОВАНИЕ КЛАССОВ, НАСЛЕДОВАНИЯ И ПРОТОТИПОВ (ЛР № 15):");
  lines.push("==========================================================\n");

  // 1. Собственные поля и унаследованные методы (пункт 6)
  lines.push("1. Собственные поля экземпляра и методы прототипа (пункт 6):");
  const sample15 = items[1]; // экземпляр наследника MasterClass15
  lines.push(check15('Object.hasOwn(sample, "title")', Object.hasOwn(sample15, "title"), true));
  lines.push(check15('Object.hasOwn(sample, "places")', Object.hasOwn(sample15, "places"), true));
  lines.push(check15('Object.hasOwn(sample, "cuisine")', Object.hasOwn(sample15, "cuisine"), true));
  lines.push(check15('Object.hasOwn(sample, "reserve")', Object.hasOwn(sample15, "reserve"), false));
  lines.push(check15('Object.hasOwn(sample, "describe")', Object.hasOwn(sample15, "describe"), false));
  lines.push(check15('"reserve" in sample (вся цепочка)', "reserve" in sample15, true));
  lines.push(check15('"describe" in sample (вся цепочка)', "describe" in sample15, true));
  lines.push(check15("Object.getPrototypeOf(sample) === MasterClass15.prototype", Object.getPrototypeOf(sample15) === MasterClass15.prototype, true));
  lines.push(check15("прототип MasterClass15.prototype === Lesson15.prototype", Object.getPrototypeOf(MasterClass15.prototype) === Lesson15.prototype, true));
  lines.push("   Поля title/places/cuisine — собственные; методы reserve/describe");
  lines.push("   находятся в прототипах и не копируются в экземпляр.");

  // 2. Цепочка прототипов (пункт 6)
  lines.push("\n2. Цепочка прототипов экземпляра наследника:");
  const chain15 = [];
  let proto15 = Object.getPrototypeOf(sample15);
  while (proto15 !== null) {
    chain15.push(`${proto15.constructor.name}.prototype`);
    proto15 = Object.getPrototypeOf(proto15);
  }
  chain15.push("null");
  lines.push(`   sample -> ${chain15.join(" -> ")}`);
  lines.push("   Поиск свойства: сначала сам объект, затем прототипы до null.");

  // 3. Object.create: наследование, скрытие и удаление свойства (пункт 7)
  lines.push("\n3. Object.create: чтение, скрытие собственным значением, delete (пункт 7):");
  const protoCuisine15 = { cuisine: "Русская домашняя кухня" };
  const child15 = Object.create(protoCuisine15);
  lines.push(check15("чтение унаследованного свойства", child15.cuisine, "Русская домашняя кухня"));
  lines.push(check15("до присваивания свойства нет собственного", Object.hasOwn(child15, "cuisine"), false));
  child15.cuisine = "Французская классика";
  lines.push(check15("собственное значение скрывает унаследованное", child15.cuisine, "Французская классика"));
  lines.push(check15("после присваивания свойство собственное", Object.hasOwn(child15, "cuisine"), true));
  lines.push(check15("прототип не изменился", protoCuisine15.cuisine, "Русская домашняя кухня"));
  delete child15.cuisine;
  lines.push(check15("после delete снова видно унаследованное", child15.cuisine, "Русская домашняя кухня"));
  lines.push(check15("после delete собственного свойства нет", Object.hasOwn(child15, "cuisine"), false));
  lines.push("   Присваивание создаёт собственное свойство и скрывает свойство");
  lines.push("   прототипа; delete собственного свойства вновь открывает унаследованное.");

  // 4. Нулевой ресурс (пункт 8)
  lines.push("\n4. Нулевой ресурс (пункт 8):");
  const zero15 = new Lesson15("Демо-занятие", 0);
  lines.push(check15("reserve() при 0 мест -> false", zero15.reserve(), false));
  lines.push(check15("остаток 0 не изменился", zero15.places, 0));
  lines.push(check15("описание при 0 мест", zero15.describe(), "Демо-занятие: свободно 0 мест"));

  // 5. Недопустимое начальное значение (пункты 2 и 8)
  lines.push("\n5. Недопустимое начальное значение ресурса (пункты 2, 8):");
  lines.push(check15("new Lesson15(-1) выбрасывает Error", creationError15(() => new Lesson15("Демо", -1)), "Error"));
  lines.push(check15("new Lesson15(1.5) выбрасывает Error", creationError15(() => new Lesson15("Демо", 1.5)), "Error"));
  lines.push(check15('new Lesson15("abc") выбрасывает Error', creationError15(() => new Lesson15("Демо", "abc")), "Error"));
  lines.push(check15("new MasterClass15(-2, кухня) выбрасывает Error", creationError15(() => new MasterClass15("Демо", -2, "Русская")), "Error"));
  lines.push(check15("new Lesson15(0) допустим (0 мест)", creationError15(() => new Lesson15("Демо", 0)), null));
  let invalidMessage15 = "";
  try {
    new Lesson15("Демо", -1);
  } catch (error) {
    invalidMessage15 = error.message;
  }
  lines.push(`   Текст ошибки конструктора: «${invalidMessage15}».`);

  // 6. Независимость экземпляров и общий метод (пункт 8)
  lines.push("\n6. Независимость экземпляров (пункт 8):");
  const indA15 = new Lesson15("Демо A", 2);
  const indB15 = new MasterClass15("Демо B", 3, "Итальянская");
  indA15.reserve();
  lines.push(check15("после брони A объект B не изменился", indB15.places, 3));
  lines.push(check15("объект A уменьшился", indA15.places, 1));
  lines.push(check15("метод reserve общий для обоих (из прототипа)", indA15.reserve === indB15.reserve, true));
  lines.push("   У каждого экземпляра свои значения полей, но метод reserve");
  lines.push("   наследуется без копирования в объект.");

  // 7. super в переопределённом методе (пункт 3)
  lines.push("\n7. Переопределённый describe() и super (пункт 3):");
  const demoMaster15 = new MasterClass15("Демо-класс", 2, "Французская");
  lines.push(`   describe(): ${demoMaster15.describe()}`);
  lines.push(check15("содержит описание родителя", demoMaster15.describe().includes("свободно 2 мест"), true));
  lines.push(check15("содержит дополнительное поле кухни", demoMaster15.describe().includes("Французская"), true));
  lines.push(check15("describe наследника отличается от базового", demoMaster15.describe !== Lesson15.prototype.describe, true));

  return lines.join("\n");
}

/* --------------------------------------------------------------------------
   Отчёт об асинхронности (работа № 16, пункты 5–7).
   Состояние исследования передаётся параметром state:
   { predicted, actual, callbackResult, promiseResult, measureText }.
   -------------------------------------------------------------------------- */

export function renderAsyncResearch16(state) {
  const output = document.querySelector("#async-research-output");
  if (!output) return;

  const { predicted, actual, callbackResult, promiseResult, measureText } = state;

  const lines = [];
  lines.push("ИССЛЕДОВАНИЕ ОТЛОЖЕННЫХ И АСИНХРОННЫХ ВЫЧИСЛЕНИЙ (ЛР № 16):");
  lines.push("===========================================================\n");

  // 1. Порядок выполнения A, B, C, D (пункт 5)
  lines.push("1. Опыт с порядком выполнения (пункт 5):");
  lines.push("   Код: console.log(A); setTimeout(B, 0); Promise.resolve().then(C); console.log(D);");
  lines.push(`   Предполагаемый порядок (записан до запуска): ${predicted.join(", ")}`);
  const actualText = actual.length === 4 ? actual.join(", ") : `${actual.join(", ")} (ожидание таймера…)`;
  lines.push(`   Фактический порядок из консоли: ${actualText}`);
  const orderMatches = actual.length === 4 && actual.join(",") === predicted.join(",");
  lines.push(`   Совпадение: ${actual.length === 4 ? (orderMatches ? "да" : "нет") : "ожидается"}`);
  lines.push("   Объяснение: синхронный код A и D выполняется сразу; затем цикл событий");
  lines.push("   берёт микрозадачу промиса C, и только после неё задачу таймера B.");
  lines.push("   Нулевая задержка не означает немедленный вызов.");

  // 2. Callback и Promise (пункт 3)
  lines.push("\n2. Получение массива из трёх записей (пункт 3):");
  lines.push(`   callback: ${callbackResult}`);
  lines.push(`   Promise:  ${promiseResult}`);
  lines.push("   Результат одинаков, но при callback он передаётся в функцию done,");
  lines.push("   а Promise возвращает будущий результат и обрабатывается через then/catch.");
  lines.push("   Не всякий callback асинхронен: например, forEach вызывает callback синхронно.");

  // 3. Обработка ошибки и восстановление интерфейса (пункты 4 и 7)
  lines.push("\n3. Обработка ошибки и восстановление интерфейса (пункты 4, 7):");
  lines.push("   Переключатель «Ошибка» приводит к reject(new Error(...));");
  lines.push("   await передаёт ошибку в catch, статус показывает её текст;");
  lines.push("   finally возвращает кнопку в рабочее состояние при любом исходе.");
  lines.push("   Во время ожидания кнопка загрузки заблокирована (disabled),");
  lines.push("   но остальные кнопки сайта продолжают работать: await не блокирует страницу.");

  // 4. Отложенное напоминание (пункт 2)
  lines.push("\n4. Отложенное напоминание с отменой (пункт 2):");
  lines.push("   setTimeout сохраняет идентификатор в reminderTimer16;");
  lines.push("   clearTimeout(reminderTimer16) отменяет действие до срабатывания;");
  lines.push("   повторный запуск сначала отменяет предыдущий таймер, поэтому");
  lines.push("   сообщение появляется только один раз.");

  // 5. Измерения (пункт 6)
  lines.push("\n5. Измерение способов ожидания (пункт 6):");
  lines.push(measureText.split("\n").map(line => `   ${line}`).join("\n"));

  output.textContent = lines.join("\n");
}

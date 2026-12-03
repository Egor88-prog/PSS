"use strict";

/* ==========================================================================
   Лабораторная работа № 15
   Кулинарная мастерская (вариант 6)
   Создание классов и методов классов. Реализация механизма наследования
   свойств и методов.
   Индивидуальное задание: Занятие → мастер-класс; дополнительное поле — кухня.

   Сайт работы № 14 сохранён: сценарий js/lab14.js продолжает работать,
   а js/lab15.js подключается дополнительно и добавляет блок классов.
   Объекты предыдущей работы (мастер-классы с местами) преобразованы
   в экземпляры классов с базовым классом и наследником.
   ========================================================================== */

/* --------------------------------------------------------------------------
   Часть 1. Базовый класс и наследник (пункты 2 и 3).
   Класс объявляется до использования; экземпляр создаётся оператором new.
   -------------------------------------------------------------------------- */

// Базовый класс «Занятие»: название и числовой ресурс (места).
// Конструктор проверяет начальное значение ресурса (пункт 2).
class Lesson15 {
  constructor(title, places) {
    if (!Number.isInteger(places) || places < 0) {
      throw new Error("Некорректное число мест: ожидается целое число ≥ 0");
    }
    // Через this записываются собственные свойства экземпляра.
    this.title = title;
    this.places = places;
  }

  // Обычные методы находятся в прототипе класса и общие для всех экземпляров.
  reserve() {
    if (this.places === 0) return false;
    this.places -= 1;
    return true;
  }

  describe() {
    return `${this.title}: свободно ${this.places} мест`;
  }
}

// Производный класс «Мастер-класс» (пункт 3): дополнительное поле «кухня»
// и переопределённый describe(), вызывающий реализацию родителя через super.
class MasterClass15 extends Lesson15 {
  constructor(title, places, cuisine) {
    // super(...) вызывает конструктор родителя; до него обращаться к this нельзя.
    super(title, places);
    this.cuisine = cuisine;
  }

  describe() {
    return `${super.describe()} — кухня: ${this.cuisine}`;
  }
}

// Не менее трёх экземпляров, включая два объекта наследника (пункт 4).
// Это объекты предыдущей работы, преобразованные в экземпляры классов.
const lessons15 = [
  new Lesson15("Омлет с зеленью", 8),
  new MasterClass15("Яблочный пирог", 6, "Русская домашняя"),
  new MasterClass15("Тыквенный крем-десерт", 4, "Французская классика")
];

/* --------------------------------------------------------------------------
   Часть 2. Вывод карточек и описаний на страницу (пункты 4 и 5).
   -------------------------------------------------------------------------- */

const cards15 = document.querySelector("#cards15");
const classesOutput15 = document.querySelector("#classes15");

// Описания объектов в <pre id="classes15"> (по примеру задания).
function renderDescriptions15() {
  if (!classesOutput15) return;
  classesOutput15.textContent = lessons15.map(item => item.describe()).join("\n");
}

// Карточки с кнопками действия. Обработчик через обёртку () => item.reserve()
// сохраняет this объекта; ресурс уменьшается только при положительном остатке.
function renderCards15() {
  if (!cards15) return;
  cards15.replaceChildren();

  lessons15.forEach((item, index) => {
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

    // Обёртка (пункт 5): метод вызывается на своём экземпляре.
    reserveBtn.addEventListener("click", () => {
      const ok = item.reserve();
      renderCards15();
      renderDescriptions15();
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
    cards15.append(article);
  });
}

renderCards15();
renderDescriptions15();

/* --------------------------------------------------------------------------
   Часть 3. Исследование прототипов и тесты (пункты 6, 7 и 8).
   Цепочка прототипов и опыт со скрытием свойства выводятся в консоль
   и в раскрывающийся блок страницы.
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

function runClassesResearch15() {
  const lines = [];
  lines.push("ИССЛЕДОВАНИЕ КЛАССОВ, НАСЛЕДОВАНИЯ И ПРОТОТИПОВ (ЛР № 15):");
  lines.push("==========================================================\n");

  // 1. Собственные поля и унаследованные методы (пункт 6)
  lines.push("1. Собственные поля экземпляра и методы прототипа (пункт 6):");
  const sample15 = lessons15[1]; // экземпляр наследника MasterClass15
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

const classesResearchReport15 = runClassesResearch15();
console.log(classesResearchReport15);

const toggleClassesResearchBtn = document.querySelector("#toggle-classes-research-btn");
const classesResearchPanel = document.querySelector("#classes-research-panel");
const classesResearchOutput = document.querySelector("#classes-research-output");

if (classesResearchOutput) {
  classesResearchOutput.textContent = classesResearchReport15;
}

if (toggleClassesResearchBtn && classesResearchPanel) {
  toggleClassesResearchBtn.addEventListener("click", function () {
    const isHidden = classesResearchPanel.hidden;
    classesResearchPanel.hidden = !isHidden;
    toggleClassesResearchBtn.setAttribute("aria-expanded", String(isHidden));
    toggleClassesResearchBtn.textContent = isHidden
      ? "Скрыть исследование прототипов и тесты (пункты 6–8)"
      : "Показать исследование прототипов и тесты (пункты 6–8)";
  });
}

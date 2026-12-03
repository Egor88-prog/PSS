"use strict";

/* ==========================================================================
   Лабораторная работа № 16
   Кулинарная мастерская (вариант 6)
   Реализация отложенных и асинхронных вычислений.
   Индивидуальное задание: список мастер-классов; напоминание о записи.

   Сайт работ № 14–15 сохранён: сценарии js/lab14.js и js/lab15.js продолжают
   работать, js/lab16.js подключается дополнительно и добавляет блок
   асинхронной загрузки, отложенного напоминания и измерений.
   Загрузка имитируется локально, подключение к Интернету не требуется.
   ========================================================================== */

/* --------------------------------------------------------------------------
   Часть 1. Имитация загрузки данных: callback и Promise (пункт 3).
   -------------------------------------------------------------------------- */

// Данные варианта 6: три записи о мастер-классах.
const masterClassData16 = [
  { title: "Омлет с зеленью", day: "Вт", time: "16:00" },
  { title: "Яблочный пирог", day: "Чт", time: "16:00" },
  { title: "Тыквенный крем-десерт", day: "Пт", time: "15:30" }
];

// Форматирование записи (используется и в интерфейсе, и в консоли).
const formatClass16 = item => `${item.title} — ${item.day} ${item.time}`;

// Способ 1: функция обратного вызова. Результат передаётся в done,
// а не возвращается через return из внешней функции.
// Сигнатура done(items, error): при ошибке items === null.
function loadCallback16(done, fail = false) {
  setTimeout(() => {
    if (fail) {
      done(null, new Error("Данные недоступны: сервер мастерской не ответил"));
    } else {
      done(masterClassData16.map(formatClass16), null);
    }
  }, 800);
}

// Способ 2: Promise. Состояние pending -> fulfilled (resolve) или rejected (reject).
function load16(fail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fail) {
        reject(new Error("Данные недоступны: сервер мастерской не ответил"));
      } else {
        resolve(masterClassData16.map(formatClass16));
      }
    }, 800);
  });
}

/* --------------------------------------------------------------------------
   Часть 2. Интерфейс загрузки через async/await (пункты 1 и 4).
   Во время ожидания кнопка блокируется, при любом исходе восстанавливается.
   -------------------------------------------------------------------------- */

const button16 = document.querySelector("#load16");
const failure16 = document.querySelector("#fail16");
const status16 = document.querySelector("#status16");
const dataOutput16 = document.querySelector("#data16");

if (button16 && failure16 && status16) {
  button16.addEventListener("click", async () => {
    // Блокировка повторной загрузки на время ожидания (пункт 4).
    button16.disabled = true;
    status16.textContent = "Загрузка…";
    if (dataOutput16) dataOutput16.textContent = "";

    try {
      // await приостанавливает эту функцию, но не блокирует страницу.
      const items = await load16(failure16.checked);
      status16.textContent = `Загружено записей: ${items.length}.`;
      if (dataOutput16) {
        dataOutput16.textContent = items.map((line, i) => `${i + 1}. ${line}`).join("\n");
      }
    } catch (error) {
      // Ошибки ожидаемых операций перехватываются try/catch.
      status16.textContent = `Ошибка: ${error.message}`;
      if (dataOutput16) dataOutput16.textContent = "Данные не получены.";
    } finally {
      // Восстановление интерфейса при любом исходе (пункт 4).
      button16.disabled = false;
    }
  });
}

/* --------------------------------------------------------------------------
   Часть 3. Отложенное напоминание с отменой (пункт 2).
   Идентификатор таймера хранится; новый запуск отменяет предыдущий.
   -------------------------------------------------------------------------- */

const remindBtn16 = document.querySelector("#remind16");
const cancelRemindBtn16 = document.querySelector("#cancel-remind16");
const remindStatus16 = document.querySelector("#remind-status16");

// Идентификатор таймера: null, когда отложенное действие не запланировано.
let reminderTimer16 = null;
const REMINDER_DELAY16 = 3000;

if (remindBtn16 && cancelRemindBtn16 && remindStatus16) {
  remindBtn16.addEventListener("click", () => {
    // При новом запуске предыдущий таймер отменяется (пункт 2).
    if (reminderTimer16 !== null) {
      clearTimeout(reminderTimer16);
    }
    remindStatus16.textContent = `Напоминание запланировано через ${REMINDER_DELAY16 / 1000} с. Можно отменить или запустить заново.`;

    reminderTimer16 = setTimeout(() => {
      reminderTimer16 = null;
      remindStatus16.textContent = "Напоминание о записи: осенний поток мастер-классов, группы по 8 человек. Запись у старосты группы или через форму записи на сайте.";
    }, REMINDER_DELAY16);
  });

  cancelRemindBtn16.addEventListener("click", () => {
    if (reminderTimer16 === null) {
      remindStatus16.textContent = "Отменять нечего: отложенное напоминание не запланировано.";
      return;
    }
    clearTimeout(reminderTimer16);
    reminderTimer16 = null;
    remindStatus16.textContent = "Напоминание отменено (clearTimeout): сообщение не появится.";
  });
}

/* --------------------------------------------------------------------------
   Часть 4. Опыт с порядком выполнения A, B, C, D (пункт 5).
   Предполагаемый порядок записан до запуска: A, D, C, B.
   Синхронный код (A, D) -> микрозадача промиса (C) -> задача таймера (B).
   -------------------------------------------------------------------------- */

const PREDICTED_ORDER16 = ["A", "D", "C", "B"];
const actualOrder16 = [];

console.log("A");
actualOrder16.push("A");

setTimeout(() => {
  console.log("B");
  actualOrder16.push("B");
  renderAsyncResearch16();
}, 0);

Promise.resolve().then(() => {
  console.log("C");
  actualOrder16.push("C");
});

console.log("D");
actualOrder16.push("D");

/* --------------------------------------------------------------------------
   Часть 5. Сравнение callback и Promise в консоли (пункт 3).
   -------------------------------------------------------------------------- */

let callbackResult16 = "ожидается…";
let promiseResult16 = "ожидается…";

loadCallback16((items, error) => {
  callbackResult16 = error ? `ошибка: ${error.message}` : items.join("; ");
  console.log("callback:", error ? error.message : items);
  renderAsyncResearch16();
});

load16()
  .then(items => {
    promiseResult16 = items.join("; ");
    console.log("Promise:", items);
    renderAsyncResearch16();
  })
  .catch(error => {
    promiseResult16 = `ошибка: ${error.message}`;
    console.error(error);
    renderAsyncResearch16();
  });

/* --------------------------------------------------------------------------
   Часть 6. Две независимые операции: последовательный await и Promise.all
   с измерением через performance.now() (пункт 6).
   -------------------------------------------------------------------------- */

// Независимые операции с задержками 600 и 900 мс.
function loadSchedule16() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Расписание занятий"), 600);
  });
}

function loadProducts16() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Перечень продуктов"), 900);
  });
}

const measureBtn16 = document.querySelector("#measure16");
const measureOutput16 = document.querySelector("#measure-output16");
let measureText16 = "Нажмите «Сравнить ожидание», чтобы измерить длительность двух способов.";

async function measureWaiting16() {
  // Последовательное ожидание: зависимые действия одно за другим.
  const startSeq = performance.now();
  const first = await loadSchedule16();
  const second = await loadProducts16();
  const sequentialMs = performance.now() - startSeq;

  // Promise.all: независимые операции ожидаются совместно,
  // результаты сохраняют порядок входного массива.
  const startAll = performance.now();
  const [firstAll, secondAll] = await Promise.all([loadSchedule16(), loadProducts16()]);
  const parallelMs = performance.now() - startAll;

  const lines = [];
  lines.push("СРАВНЕНИЕ СПОСОБОВ ОЖИДАНИЯ (пункт 6):");
  lines.push("======================================");
  lines.push("Две независимые операции: 600 мс и 900 мс.");
  lines.push("");
  lines.push(`1. Последовательный await: ${sequentialMs.toFixed(0)} мс`);
  lines.push(`   Результат: ${first}; ${second}`);
  lines.push("   Операции выполняются одна за другой: 600 + 900 ≈ 1500 мс.");
  lines.push("");
  lines.push(`2. Promise.all: ${parallelMs.toFixed(0)} мс`);
  lines.push(`   Результат: ${firstAll}; ${secondAll}`);
  lines.push("   Операции запускаются вместе, ожидание ≈ 900 мс (по большей задержке).");
  lines.push("");
  lines.push(`3. Выигрыш Promise.all: ${(sequentialMs - parallelMs).toFixed(0)} мс`);
  lines.push(`   Отношение: последовательное ожидание дольше в ${(sequentialMs / parallelMs).toFixed(2)} раза.`);
  lines.push("");
  lines.push("Порядок результатов Promise.all совпадает с порядком входного массива.");
  lines.push("Если один промис отклонён, общий промис отклоняется; остальные");
  lines.push("операции автоматически не отменяются.");

  measureText16 = lines.join("\n");
  if (measureOutput16) measureOutput16.textContent = measureText16;
  console.log(measureText16);
  renderAsyncResearch16();
}

if (measureBtn16) {
  measureBtn16.addEventListener("click", async () => {
    measureBtn16.disabled = true;
    if (measureOutput16) measureOutput16.textContent = "Измерение…";
    try {
      await measureWaiting16();
    } finally {
      measureBtn16.disabled = false;
    }
  });
}

/* --------------------------------------------------------------------------
   Часть 7. Отчёт исследования: порядок выполнения, callback и Promise.
   -------------------------------------------------------------------------- */

function renderAsyncResearch16() {
  const output = document.querySelector("#async-research-output");
  if (!output) return;

  const lines = [];
  lines.push("ИССЛЕДОВАНИЕ ОТЛОЖЕННЫХ И АСИНХРОННЫХ ВЫЧИСЛЕНИЙ (ЛР № 16):");
  lines.push("===========================================================\n");

  // 1. Порядок выполнения A, B, C, D (пункт 5)
  lines.push("1. Опыт с порядком выполнения (пункт 5):");
  lines.push("   Код: console.log(A); setTimeout(B, 0); Promise.resolve().then(C); console.log(D);");
  lines.push(`   Предполагаемый порядок (записан до запуска): ${PREDICTED_ORDER16.join(", ")}`);
  const actualText = actualOrder16.length === 4 ? actualOrder16.join(", ") : `${actualOrder16.join(", ")} (ожидание таймера…)`;
  lines.push(`   Фактический порядок из консоли: ${actualText}`);
  const orderMatches = actualOrder16.length === 4 && actualOrder16.join(",") === PREDICTED_ORDER16.join(",");
  lines.push(`   Совпадение: ${actualOrder16.length === 4 ? (orderMatches ? "да" : "нет") : "ожидается"}`);
  lines.push("   Объяснение: синхронный код A и D выполняется сразу; затем цикл событий");
  lines.push("   берёт микрозадачу промиса C, и только после неё задачу таймера B.");
  lines.push("   Нулевая задержка не означает немедленный вызов.");

  // 2. Callback и Promise (пункт 3)
  lines.push("\n2. Получение массива из трёх записей (пункт 3):");
  lines.push(`   callback: ${callbackResult16}`);
  lines.push(`   Promise:  ${promiseResult16}`);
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
  lines.push(`   setTimeout(callback, ${REMINDER_DELAY16}) сохраняет идентификатор в reminderTimer16;`);
  lines.push("   clearTimeout(reminderTimer16) отменяет действие до срабатывания;");
  lines.push("   повторный запуск сначала отменяет предыдущий таймер, поэтому");
  lines.push("   сообщение появляется только один раз.");

  // 5. Измерения (пункт 6)
  lines.push("\n5. Измерение способов ожидания (пункт 6):");
  lines.push(measureText16.split("\n").map(line => `   ${line}`).join("\n"));

  output.textContent = lines.join("\n");
}

renderAsyncResearch16();

const toggleAsyncResearchBtn = document.querySelector("#toggle-async-research-btn");
const asyncResearchPanel = document.querySelector("#async-research-panel");

if (toggleAsyncResearchBtn && asyncResearchPanel) {
  toggleAsyncResearchBtn.addEventListener("click", function () {
    const isHidden = asyncResearchPanel.hidden;
    asyncResearchPanel.hidden = !isHidden;
    toggleAsyncResearchBtn.setAttribute("aria-expanded", String(isHidden));
    toggleAsyncResearchBtn.textContent = isHidden
      ? "Скрыть исследование асинхронности (пункты 3, 5, 6)"
      : "Показать исследование асинхронности (пункты 3, 5, 6)";
  });
}

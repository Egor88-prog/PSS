/* ==========================================================================
   js/main.js — точка входа (ЛР № 17)
   Кулинарная мастерская (вариант 6)

   Связывает модули данных, модели, загрузки и интерфейса:
   импортирует объявления, создаёт занятия из данных сайта,
   связывает асинхронную загрузку с отображением и обработкой ошибки.
   Подключается единственным тегом <script type="module" src="js/main.js">.
   Сценарий lab14.js (работа № 14) подключён отдельно и не переносился.
   Загрузка имитируется локально, подключение к Интернету не требуется.
   ========================================================================== */

import { masterClasses } from "./data.js";
import { Lesson15, MasterClass15 } from "./model.js";
import render, {
  renderDescriptions15,
  renderCards15,
  renderList17,
  runClassesResearch15,
  renderAsyncResearch16
} from "./ui.js";
import { load16, loadCallback16, loadSchedule16, loadProducts16 } from "./service.js";

// Работа № 18: панель BOM и внутренняя навигация (импорт для эффекта, без обычного script).
import "./lab18.js";
// Работа № 19: доступ к элементам DOM, поиск и выделение карточек.
import "./lab19.js";
// Работа № 20: иерархические переходы и делегирование событий.
import "./lab20.js";
// Работа № 21: создание, редактирование и удаление элементов DOM.
import "./lab21.js";
// Работа № 22: обработчики, распространение и отмена событий.
import "./lab22.js";

// Связка данных и модели (пункт 4): записи превращаются в экземпляры классов.
const lessons = masterClasses.map(record => record.cuisine
  ? new MasterClass15(record.title, record.places, record.cuisine)
  : new Lesson15(record.title, record.places));

/* --------------------------------------------------------------------------
   Часть 1. Отображение занятий и список-демонстрация модулей (ЛР15 + ЛР17).
   -------------------------------------------------------------------------- */

renderCards15(lessons);
renderDescriptions15(lessons);
// Экспорт по умолчанию js/ui.js (функция отображения) связывает
// data → model → ui: список-демонстрация в разделе модулей.
render(document.querySelector("#list17"), lessons);

// Исследование классов и прототипов (работа № 15, пункты 6–8).
const classesResearchReport15 = runClassesResearch15(lessons);
console.log(classesResearchReport15);

const classesResearchOutput = document.querySelector("#classes-research-output");
if (classesResearchOutput) {
  classesResearchOutput.textContent = classesResearchReport15;
}

const toggleClassesResearchBtn = document.querySelector("#toggle-classes-research-btn");
const classesResearchPanel = document.querySelector("#classes-research-panel");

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

/* --------------------------------------------------------------------------
   Часть 2. Загрузка через async/await, интерфейс и ошибка (ЛР16, пункты 1, 4).
   -------------------------------------------------------------------------- */

const PREDICTED_ORDER16 = ["A", "D", "C", "B"];

// Состояние исследования асинхронности собирается здесь и передаётся
// в renderAsyncResearch16(state).
const asyncState16 = {
  predicted: PREDICTED_ORDER16,
  actual: [],
  callbackResult: "ожидается…",
  promiseResult: "ожидается…",
  measureText: "Нажмите «Сравнить ожидание», чтобы измерить длительность двух способов."
};

const button16 = document.querySelector("#load16");
const failure16 = document.querySelector("#fail16");
const status16 = document.querySelector("#status16");
const dataOutput16 = document.querySelector("#data16");

if (button16 && failure16 && status16) {
  button16.addEventListener("click", async () => {
    // Блокировка повторной загрузки на время ожидания (работа № 16, пункт 4).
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
      // Восстановление интерфейса при любом исходе (работа № 16, пункт 4).
      button16.disabled = false;
    }
  });
}

/* --------------------------------------------------------------------------
   Часть 3. Отложенное напоминание с отменой (ЛР16, пункт 2).
   -------------------------------------------------------------------------- */

const remindBtn16 = document.querySelector("#remind16");
const cancelRemindBtn16 = document.querySelector("#cancel-remind16");
const remindStatus16 = document.querySelector("#remind-status16");

// Идентификатор таймера: null, когда отложенное действие не запланировано.
let reminderTimer16 = null;
const REMINDER_DELAY16 = 3000;

if (remindBtn16 && cancelRemindBtn16 && remindStatus16) {
  remindBtn16.addEventListener("click", () => {
    // При новом запуске предыдущий таймер отменяется (работа № 16, пункт 2).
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
   Часть 4. Опыт с порядком выполнения A, B, C, D (ЛР16, пункт 5).
   Предполагаемый порядок записан до запуска: A, D, C, B.
   -------------------------------------------------------------------------- */

console.log("A");
asyncState16.actual.push("A");

setTimeout(() => {
  console.log("B");
  asyncState16.actual.push("B");
  renderAsyncResearch16(asyncState16);
}, 0);

Promise.resolve().then(() => {
  console.log("C");
  asyncState16.actual.push("C");
});

console.log("D");
asyncState16.actual.push("D");

/* --------------------------------------------------------------------------
   Часть 5. Сравнение callback и Promise в консоли (ЛР16, пункт 3).
   -------------------------------------------------------------------------- */

loadCallback16((items, error) => {
  asyncState16.callbackResult = error ? `ошибка: ${error.message}` : items.join("; ");
  console.log("callback:", error ? error.message : items);
  renderAsyncResearch16(asyncState16);
});

load16()
  .then(items => {
    asyncState16.promiseResult = items.join("; ");
    console.log("Promise:", items);
    renderAsyncResearch16(asyncState16);
  })
  .catch(error => {
    asyncState16.promiseResult = `ошибка: ${error.message}`;
    console.error(error);
    renderAsyncResearch16(asyncState16);
  });

/* --------------------------------------------------------------------------
   Часть 6. Последовательный await и Promise.all, измерение (ЛР16, пункт 6).
   -------------------------------------------------------------------------- */

const measureBtn16 = document.querySelector("#measure16");
const measureOutput16 = document.querySelector("#measure-output16");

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

  asyncState16.measureText = lines.join("\n");
  if (measureOutput16) measureOutput16.textContent = asyncState16.measureText;
  console.log(asyncState16.measureText);
  renderAsyncResearch16(asyncState16);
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
   Часть 7. Отчёт об исследовании (ЛР16, пункты 5–7).
   -------------------------------------------------------------------------- */

renderAsyncResearch16(asyncState16);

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

/* --------------------------------------------------------------------------
   Часть 8. Динамический импорт справки (ЛР № 17, пункт 6).
   js/help.js не запрашивается до нажатия кнопки.
   -------------------------------------------------------------------------- */

const helpBtn17 = document.querySelector("#help17-btn");
const helpOutput17 = document.querySelector("#help17-output");

if (helpBtn17 && helpOutput17) {
  helpBtn17.addEventListener("click", async () => {
    helpBtn17.disabled = true;
    try {
      // Динамический import(): возвращает Promise с объектом экспортов.
      const helpModule = await import("./help.js");
      helpModule.showHelp();
    } catch (error) {
      helpOutput17.hidden = false;
      helpOutput17.textContent = `Не удалось загрузить модуль справки: ${error.message}`;
    } finally {
      helpBtn17.disabled = false;
    }
  });
}

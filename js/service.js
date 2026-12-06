/* ==========================================================================
   js/service.js — модуль загрузки (ЛР № 17)
   Кулинарная мастерская (вариант 6)

   Имитация загрузки данных работы № 16 в отдельном модуле, как требует
   задание («имитацию загрузки из работы № 16 — в отдельный service.js»).
   Тема и данные не меняются; подключение к Интернету не требуется.
   Экспортируются только те функции, которые нужны точке входа main.js.
   ========================================================================== */

import { masterClassData16 } from "./data.js";

// Форматирование записи (используется и в интерфейсе, и в консоли).
const formatClass16 = item => `${item.title} — ${item.day} ${item.time}`;

// Способ 1: функция обратного вызова. Результат передаётся в done,
// а не возвращается через return из внешней функции.
// Сигнатура done(items, error): при ошибке items === null.
export function loadCallback16(done, fail = false) {
  setTimeout(() => {
    if (fail) {
      done(null, new Error("Данные недоступны: сервер мастерской не ответил"));
    } else {
      done(masterClassData16.map(formatClass16), null);
    }
  }, 800);
}

// Способ 2: Promise. Состояние pending -> fulfilled (resolve) или rejected (reject).
export function load16(fail = false) {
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

// Независимые операции с задержками 600 и 900 мс (работа № 16, пункт 6).
export function loadSchedule16() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Расписание занятий"), 600);
  });
}

export function loadProducts16() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Перечень продуктов"), 900);
  });
}

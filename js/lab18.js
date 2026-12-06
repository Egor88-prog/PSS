/* ==========================================================================
   js/lab18.js — модуль BOM (ЛР № 18)
   Кулинарная мастерская (вариант 6)

   Организация взаимодействия с программой просмотра HTML-страниц средствами
   BOM: панель сведений о браузере, управление внутренней навигацией
   (два тематических раздела — «Мастер-классы» и «Рецепты») и переход
   к разделу по фрагменту URL.

   Файл подключается из main.js единственной строкой импорта
   (import "./lab18.js"); обычного <script> для него не нужно.
   Запускать сайт через локальный HTTP-сервер (модули по file:// блокируются).
   ========================================================================== */

import { masterClassData16 } from "./data.js";

const info18 = document.querySelector("#info18");
const viewport18 = document.querySelector("#viewport18");
const route18 = document.querySelector("#route18");
const routeRecipes18 = document.querySelector("#route18-recipes");
const back18 = document.querySelector("#back18");
const top18 = document.querySelector("#top18");
const masterclassesSection18 = document.querySelector("#masterclasses18");
const recipesSection18 = document.querySelector("#recipes18");
const masterclassesList18 = document.querySelector("#masterclasses-list18");

// Узкая область просмотра определяется медиавыражением (пункт 7).
const narrowQuery18 = window.matchMedia("(max-width: 700px)");

// Заполнение списка мастер-классов из единого источника данных сайта
// (js/data.js): тема и данные не меняются.
if (masterclassesList18) {
  const items = masterClassData16.map(item => {
    const li = document.createElement("li");
    li.textContent = `${item.title} — ${item.day} ${item.time}`;
    return li;
  });
  masterclassesList18.replaceChildren(...items);
}

// Ключевые фрагменты внутренних разделов (вариант 6).
const MASTERCLASSES_HASH18 = "#masterclasses18";
const RECIPES_HASH18 = "#recipes18";

// Обновление панели и видимости разделов по текущему URL (пункты 2, 4, 5).
// При неизвестном фрагменте и при первом открытии показана главная часть
// сайта: оба тематических раздела скрыты.
function update18() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const hash = window.location.hash || "#home";

  // Ширина/высота области просмотра, размеры экрана, язык, путь, фрагмент.
  if (info18) {
    info18.textContent =
      `${width} × ${height} (область просмотра); экран ${window.screen.width} × ${window.screen.height}; ` +
      `язык: ${window.navigator.language}; путь: ${window.location.pathname}; фрагмент: ${hash}`;
  }

  // Подпись про узкую/широкую область просмотра (пункт 7).
  if (viewport18) {
    viewport18.textContent = narrowQuery18.matches
      ? "Узкая область просмотра (≤ 700 px): разделы показываются в одну колонку."
      : "Широкая область просмотра (> 700 px).";
  }

  // Переключение видимости тематических разделов по location.hash.
  if (masterclassesSection18) masterclassesSection18.hidden = hash !== MASTERCLASSES_HASH18;
  if (recipesSection18) recipesSection18.hidden = hash !== RECIPES_HASH18;
}

// Переход к разделу: новая запись истории создаётся только при смене
// раздела (пункт 5); если раздел уже выбран, pushState не вызывается.
function goToSection18(hash) {
  const target = hash === MASTERCLASSES_HASH18 ? masterclassesSection18 : recipesSection18;
  if (window.location.hash !== hash) {
    window.history.pushState({ section: hash.slice(1) }, "", hash);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  update18();
}

// Размеры обновляются при resize (пункт 3); возврат по истории — popstate;
// ручное изменение фрагмента — hashchange.
window.addEventListener("resize", update18);
window.addEventListener("popstate", update18);
window.addEventListener("hashchange", update18);

// Подписка на смену медиавыражения (для старых браузеров — addListener).
if (typeof narrowQuery18.addEventListener === "function") {
  narrowQuery18.addEventListener("change", update18);
} else if (typeof narrowQuery18.addListener === "function") {
  narrowQuery18.addListener(update18);
}

if (route18) {
  route18.addEventListener("click", () => goToSection18(MASTERCLASSES_HASH18));
}

if (routeRecipes18) {
  routeRecipes18.addEventListener("click", () => goToSection18(RECIPES_HASH18));
}

if (back18) {
  back18.addEventListener("click", () => window.history.back());
}

if (top18) {
  top18.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

// Начальное открытие страницы: раздел должен соответствовать URL (пункт 5).
update18();

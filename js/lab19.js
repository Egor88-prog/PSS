/* ==========================================================================
   js/lab19.js — модуль доступа к элементам DOM (ЛР № 19)
   Кулинарная мастерская (вариант 6)

   Поиск и выделение существующих карточек рецептов без учёта регистра;
   сравнение методов выбора элементов DOM и поведения живой и статической
   коллекций при изменении документа.

   Файл подключается из main.js единственной строкой импорта
   (import "./lab19.js"); обычного <script> для него не нужно.
   Поиск выполняется ВНУТРИ контейнера #catalog19, поэтому похожие карточки
   других разделов сайта не выделяются.
   ========================================================================== */

// 3. getElementById для поля поиска и счётчика (символ # не нужен).
const input19 = document.getElementById("search19");
const count19 = document.getElementById("count19");
const catalog19 = document.getElementById("catalog19");
const kindCount19 = document.getElementById("kind-count19");

// 3. querySelector — первая карточка контейнера; null, если её нет.
const firstCard19 = catalog19 ? catalog19.querySelector(".card") : null;

// 4. Поиск по тексту без учёта регистра; выделение классом found.
// Пустой запрос снимает выделение; запрос повторяется при каждом вводе.
function search19() {
  if (!input19 || !count19 || !catalog19) return;
  const query = input19.value.trim().toLocaleLowerCase();

  // 3. querySelectorAll — статический NodeList всех карточек контейнера.
  const cards = catalog19.querySelectorAll(".card");
  let found = 0;
  for (const card of cards) {
    const text = card.textContent.toLocaleLowerCase();
    const matches = query !== "" && text.includes(query);
    // toggle(class, condition): добавляет при true и снимает при false.
    card.classList.toggle("found", matches);
    if (matches) found += 1;
  }
  count19.textContent = query
    ? `Найдено: ${found} из ${cards.length}`
    : `Введите запрос. Всего карточек в каталоге: ${cards.length}.`;
}

if (input19) {
  input19.addEventListener("input", search19);
}

// 5. Карточки одной категории — селектором атрибута [data-kind="dessert"].
// Число выводится отдельно от общего количества карточек.
function renderKindCount19() {
  if (!kindCount19 || !catalog19) return;
  const all = catalog19.querySelectorAll(".card").length;
  const mains = catalog19.querySelectorAll('[data-kind="main"]').length;
  const desserts = catalog19.querySelectorAll('[data-kind="dessert"]').length;
  kindCount19.textContent =
    `Категории (селектор атрибута): основных блюд [data-kind="main"] — ${mains}, десертов [data-kind="dessert"] — ${desserts}; всего карточек — ${all}.`;
}

// 6. Живая HTMLCollection (getElementsByClassName) против статического
// NodeList (querySelectorAll). Временная карточка добавляется и удаляется.
function compareCollections19() {
  if (!catalog19) return ["Контейнер #catalog19 не найден."];
  const fixed = catalog19.querySelectorAll(".card");
  const live = catalog19.getElementsByClassName("card");
  const before = { fixed: fixed.length, live: live.length };

  const extra = document.createElement("article");
  extra.className = "card";
  extra.dataset.kind = "temp";
  extra.innerHTML = "<h3>Временная карточка</h3><p>Добавлена для сравнения коллекций и затем удалена.</p>";
  catalog19.append(extra);
  const during = { fixed: fixed.length, live: live.length };

  extra.remove();
  const after = { fixed: fixed.length, live: live.length };

  return [
    `до добавления:    querySelectorAll = ${before.fixed}, getElementsByClassName = ${before.live}`,
    `после append:     querySelectorAll = ${during.fixed} (статический NodeList не изменился), getElementsByClassName = ${during.live} (живая HTMLCollection отразила добавление)`,
    `после remove:     querySelectorAll = ${after.fixed}, getElementsByClassName = ${after.live} (живая коллекция вернулась к исходной длине)`
  ];
}

// 7. getElementsByTagName и преобразование коллекции в массив.
// 7. Отсутствующий id и селектор без совпадений.
function runDomResearch19() {
  const lines = [];
  lines.push("ИССЛЕДОВАНИЕ ДОСТУПА К ЭЛЕМЕНТАМ DOM (ЛР № 19):");
  lines.push("==================================================\n");

  // 1. Существование элементов
  lines.push("1. Получение элементов (пункты 3, 7):");
  lines.push(`   getElementById("search19"): ${input19 ? "элемент найден" : "null"}`);
  lines.push(`   getElementById("count19"): ${count19 ? "элемент найден" : "null"}`);
  lines.push(`   getElementById("no-such-id-19"): ${document.getElementById("no-such-id-19") === null ? "null (элемента нет)" : "найден?!"}`);
  lines.push(`   catalog19.querySelector(".card"): ${firstCard19 ? `«${firstCard19.querySelector("h3") ? firstCard19.querySelector("h3").textContent : firstCard19.textContent}» (первая карточка)` : "null"}`);
  const noMatches = catalog19 ? catalog19.querySelectorAll(".no-such-card-19") : [];
  lines.push(`   catalog19.querySelectorAll(".no-such-card-19").length: ${noMatches.length} (пустой NodeList, а не null)`);

  // 2. Статическая и живая коллекции (пункт 6)
  lines.push("\n2. Статический NodeList и живая HTMLCollection при изменении документа (пункт 6):");
  for (const line of compareCollections19()) lines.push(`   ${line}`);

  // 3. getElementsByTagName и Array.from (пункт 7)
  if (catalog19) {
    lines.push("\n3. getElementsByTagName(\"article\") и преобразование в массив (пункт 7):");
    const articles = catalog19.getElementsByTagName("article");
    lines.push(`   getElementsByTagName("article").length: ${articles.length}`);
    const titles = Array.from(articles).map(a => (a.querySelector("h3") ? a.querySelector("h3").textContent : "без заголовка"));
    lines.push(`   Array.from(...).map(h3): ${titles.join(" | ")}`);
  }

  // 4. Ограничение поиска контейнером (пункт 8)
  lines.push("\n4. Поиск внутри контейнера и по всей странице (пункт 8):");
  const scoped = catalog19 ? catalog19.querySelectorAll(".card").length : 0;
  const pageWide = document.querySelectorAll(".card").length;
  lines.push(`   catalog19.querySelectorAll(".card").length = ${scoped} (только карточки каталога)`);
  lines.push(`   document.querySelectorAll(".card").length = ${pageWide} (включая карточки ЛР14/15/видимых разделов)`);
  lines.push("   Обработчик поиска использует catalog19.querySelectorAll(\".card\"), поэтому");
  lines.push("   похожие .card других разделов сайта не получают класс found.");

  // 5. Атрибутный селектор (пункт 5)
  if (catalog19) {
    lines.push("\n5. Селектор атрибута [data-kind] (пункт 5):");
    lines.push(`   [data-kind="main"]: ${catalog19.querySelectorAll('[data-kind="main"]').length}`);
    lines.push(`   [data-kind="dessert"]: ${catalog19.querySelectorAll('[data-kind="dessert"]').length}`);
  }

  return lines.join("\n");
}

const domResearch19 = runDomResearch19();
console.log(domResearch19);

const domResearchOutput19 = document.getElementById("dom-research-output");
if (domResearchOutput19) {
  domResearchOutput19.textContent = domResearch19;
}

const toggleDomResearchBtn = document.getElementById("toggle-dom-research-btn");
const domResearchPanel = document.getElementById("dom-research-panel");
if (toggleDomResearchBtn && domResearchPanel) {
  toggleDomResearchBtn.addEventListener("click", function () {
    const isHidden = domResearchPanel.hidden;
    domResearchPanel.hidden = !isHidden;
    toggleDomResearchBtn.setAttribute("aria-expanded", String(isHidden));
    toggleDomResearchBtn.textContent = isHidden
      ? "Скрыть исследование DOM (пункты 3, 5–8)"
      : "Показать исследование DOM (пункты 3, 5–8)";
  });
}

// Кнопка повтора опыта с живой и статической коллекциями (пункт 6).
const probe19 = document.getElementById("probe19");
const probeOutput19 = document.getElementById("probe-output19");
if (probe19 && probeOutput19) {
  probe19.addEventListener("click", () => {
    probeOutput19.textContent = compareCollections19().join("\n");
    renderKindCount19();
    search19();
  });
}

renderKindCount19();
search19();

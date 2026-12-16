/* ======================================================================
   js/lab20.js — иерархия DOM и делегирование событий (ЛР № 20)
   Кулинарная мастерская, вариант 6.
   Карточки выбираются через parentElement, children и соседние элементы.
   Один обработчик click обслуживает все кнопки внутри каталога.
   ====================================================================== */

const catalog20 = document.getElementById("catalog20");
const info20 = document.getElementById("info20");
const treeStats20 = document.getElementById("tree-stats20");
const treeExample20 = document.getElementById("tree-example20");

function titleOf20(card) {
  const heading = Array.from(card.children).find(child => child.matches("h3"));
  return heading ? heading.textContent.trim() : "рецепт без названия";
}

function selectCard20(card, message = "") {
  for (const item of catalog20.children) {
    if (item.classList.contains("card")) {
      item.classList.toggle("selected", item === card);
    }
  }
  if (info20) {
    info20.textContent = message || `Выбрана карточка: «${titleOf20(card)}».`;
  }
}

if (catalog20 && info20) {
  const cards20 = Array.from(catalog20.children).filter(child => child.classList.contains("card"));
  const first20 = catalog20.firstElementChild;
  const last20 = catalog20.lastElementChild;
  const middle20 = cards20[Math.floor(cards20.length / 2)] || null;

  if (treeStats20) {
    treeStats20.textContent = [
      `catalog20.children.length = ${catalog20.children.length} — только дочерние элементы`,
      `catalog20.childNodes.length = ${catalog20.childNodes.length} — элементы плюс текстовые узлы пробелов и переносов строк`,
      `Первый элемент: ${first20 ? `«${titleOf20(first20)}»` : "нет (null)"}`,
      `Последний элемент: ${last20 ? `«${titleOf20(last20)}»` : "нет (null)"}`,
      middle20
        ? `Средняя карточка «${titleOf20(middle20)}»: parentElement = #${middle20.parentElement.id}; previousElementSibling = «${titleOf20(middle20.previousElementSibling)}»; nextElementSibling = «${titleOf20(middle20.nextElementSibling)}».`
        : "Средняя карточка отсутствует."
    ].join("\n");
  }

  if (treeExample20) {
    treeExample20.textContent = [
      "#catalog20 (section)",
      "├── article.card (рецепт)",
      "│   ├── h3 (название)",
      "│   ├── p.recipe-description (описание)",
      "│   └── div.card-actions → button → span (текст кнопки)",
      "├── article.card (следующий рецепт) — сосед первой карточки",
      "└── … ещё три карточки того же уровня"
    ].join("\n");
  }

  // Единственный обработчик: кнопки всех карточек обслуживаются делегированно.
  catalog20.addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;

    // closest учитывает нажатие на вложенный span, а contains ограничивает каталог.
    const button = event.target.closest("button[data-action]");
    if (!button || !catalog20.contains(button)) return;

    const card = button.closest(".card");
    if (!card || card.parentElement !== catalog20 || !catalog20.contains(card)) return;

    const action = button.dataset.action;
    if (action === "select") {
      selectCard20(card);
      return;
    }

    if (action === "description") {
      // От кнопки идём к карточке-предку, затем к её прямому дочернему описанию.
      const description = Array.from(card.children)
        .find(child => child.classList.contains("recipe-description"));
      if (description) {
        selectCard20(card, `Описание рецепта «${titleOf20(card)}»: ${description.textContent.trim()}`);
      }
      return;
    }

    if (action === "previous" || action === "next") {
      const neighbor = action === "previous"
        ? card.previousElementSibling
        : card.nextElementSibling;
      if (!neighbor || neighbor.parentElement !== catalog20 || !neighbor.classList.contains("card")) {
        // На границе списка текущий выбор не меняем.
        info20.textContent = action === "previous"
          ? `У «${titleOf20(card)}» нет предыдущего рецепта. Выбор оставлен без изменений.`
          : `У «${titleOf20(card)}» нет следующего рецепта. Выбор оставлен без изменений.`;
        return;
      }
      selectCard20(neighbor, `Переход ${action === "previous" ? "назад" : "вперёд"}: выбрана карточка «${titleOf20(neighbor)}».`);
    }
  });

  // Начальное состояние помогает сразу проверить граничный переход «назад».
  if (first20 && first20.classList.contains("card")) {
    selectCard20(first20, `Каталог готов: ${cards20.length} рецептов. Изначально выбрана первая карточка.`);
  }

  console.log("ЛР20 — children/childNodes:", catalog20.children.length, catalog20.childNodes.length);
  console.log("ЛР20 — первый/последний:", first20, last20);
  console.log("ЛР20 — средняя карточка и соседи:", middle20, middle20?.previousElementSibling, middle20?.nextElementSibling);
}

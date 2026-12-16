/* ======================================================================
   js/lab22.js — обработчики событий (ЛР № 22)
   Кулинарная мастерская, вариант 6: выбор мастер-класса и список продуктов.
   ====================================================================== */

const panel22 = document.getElementById("events22");
const cards22 = document.getElementById("cards22");
const cardStatus22 = document.getElementById("card-status22");
const selectOff22 = document.getElementById("select-off22");
const selectOn22 = document.getElementById("select-on22");
const addCard22 = document.getElementById("add-card22");
const hintButton22 = document.getElementById("hint-button22");
const hintOutput22 = document.getElementById("hint-output22");
const search22 = document.getElementById("search22");
const searchCount22 = document.getElementById("search-count22");
const form22 = document.getElementById("form22");
const formInput22 = document.getElementById("form-title22");
const formOutput22 = document.getElementById("form-output22");
const traceOutput22 = document.getElementById("trace-output22");
const stopToggle22 = document.getElementById("stop-toggle22");
const stopDemo22 = document.getElementById("stop-demo22");
const clearTrace22 = document.getElementById("clear-trace22");

let nextCardNumber22 = 4;
let selectedCard22 = null;
let stopEnabled22 = false;

function trace22(phase, event) {
  if (!(event.target instanceof Element) || !traceOutput22) return;
  const isProbe = event.target.closest("#stop-demo22, #cards22 button, #form22 button[type='submit']");
  if (!isProbe) return;
  const target = event.target.tagName.toLowerCase();
  const current = event.currentTarget.id ? `#${event.currentTarget.id}` : event.currentTarget.tagName.toLowerCase();
  traceOutput22.textContent += `${phase}: target=<${target}>, currentTarget=${current}, eventPhase=${event.eventPhase}\n`;
}

function capture22(event) {
  trace22("Захват", event);
}

function bubble22(event) {
  trace22("Всплытие", event);
}

function selectWorkshop22(event) {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest('button[data-action="select"]');
  if (!button || !cards22.contains(button)) return;
  const card = button.closest(".workshop-card22");
  if (!card || card.parentElement !== cards22) return;

  for (const item of cards22.children) item.classList.toggle("selected", item === card);
  selectedCard22 = card;
  const ingredients = (card.dataset.ingredients || "").split("|").filter(Boolean);
  cardStatus22.textContent = `Выбран мастер-класс «${card.dataset.title}». Продукты: ${ingredients.join(", ") || "список пока не указан"}.`;
}

function setSelectionStatus22(message) {
  if (cardStatus22) cardStatus22.textContent = message;
}

function disableSelection22() {
  cards22.removeEventListener("click", selectWorkshop22);
  selectOff22.disabled = true;
  selectOn22.disabled = false;
  setSelectionStatus22("Реакция выбора отключена. Слушатель снят через removeEventListener().");
}

function enableSelection22() {
  // Повторное добавление той же ссылки на функцию не создаёт дубликат.
  cards22.addEventListener("click", selectWorkshop22);
  selectOn22.disabled = true;
  selectOff22.disabled = false;
  setSelectionStatus22("Реакция выбора включена. Нажмите на действие карточки.");
}

function createWorkshopCard22(title, ingredients, description) {
  const card = document.createElement("article");
  card.classList.add("card", "workshop-card22");
  card.dataset.title = title;
  card.dataset.ingredients = ingredients.join("|");

  const heading = document.createElement("h3");
  heading.textContent = title;
  const paragraph = document.createElement("p");
  paragraph.textContent = description;
  const button = document.createElement("button");
  button.type = "button";
  button.classList.add("btn", "btn-secondary");
  button.dataset.action = "select";
  const buttonText = document.createElement("span");
  buttonText.textContent = "Выбрать мастер-класс";
  button.append(buttonText);
  card.append(heading, paragraph, button);
  return card;
}

if (panel22) {
  // Диагностика распространения событий: один слушатель захвата и один всплытия.
  panel22.addEventListener("click", capture22, { capture: true });
  panel22.addEventListener("click", bubble22);
}

if (cards22 && selectOff22 && selectOn22) {
  cards22.addEventListener("click", selectWorkshop22);
  selectOff22.addEventListener("click", disableSelection22);
  selectOn22.addEventListener("click", enableSelection22);
}

if (addCard22 && cards22) {
  addCard22.addEventListener("click", () => {
    const title = `Новый мастер-класс № ${nextCardNumber22++}`;
    const card = createWorkshopCard22(
      title,
      ["мука", "яйца", "молоко", "сезонные продукты"],
      "Карточка добавлена после загрузки страницы; делегированный обработчик уже готов её обслужить."
    );
    cards22.append(card);
    setSelectionStatus22(`Добавлена карточка «${title}». Её кнопка работает через делегирование.`);
  });
}

if (hintButton22 && hintOutput22) {
  hintButton22.addEventListener("click", () => {
    hintOutput22.textContent = "Для мастер-класса подготовьте продукты по рецепту, кухонные весы, миски, разделочную доску и фартук. Уточните аллергию и принесите контейнер для готового блюда.";
  }, { once: true });
}

if (search22 && searchCount22) {
  const updateSearchCount22 = () => {
    searchCount22.textContent = `Введено символов: ${search22.value.length}.`;
  };
  search22.addEventListener("input", updateSearchCount22);
  search22.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      search22.value = "";
      updateSearchCount22();
      search22.focus();
    }
  });
  updateSearchCount22();
}

if (form22 && formInput22 && formOutput22) {
  form22.addEventListener("submit", event => {
    event.preventDefault();
    const title = formInput22.value.trim();
    formOutput22.textContent = title
      ? `Заявка принята: «${title}». Страница не перезагружалась (preventDefault).`
      : "Введите название мастер-класса.";
  });
}

function stopPropagation22(event) {
  event.stopPropagation();
  if (traceOutput22) traceOutput22.textContent += "На целевой кнопке вызван stopPropagation(): всплывающий слушатель панели не вызван.\n";
}

if (clearTrace22 && traceOutput22) {
  clearTrace22.addEventListener("click", () => {
    traceOutput22.textContent = "Журнал очищен. Нажмите кнопку с вложенным текстом, чтобы записать фазы события.\n";
  });
}

if (stopToggle22 && stopDemo22) {
  stopToggle22.addEventListener("click", () => {
    stopEnabled22 = !stopEnabled22;
    if (stopEnabled22) {
      stopDemo22.addEventListener("click", stopPropagation22);
      stopToggle22.textContent = "Убрать stopPropagation";
      setSelectionStatus22("Демонстрация включена: нажмите кнопку проверки, чтобы увидеть остановку всплытия.");
    } else {
      stopDemo22.removeEventListener("click", stopPropagation22);
      stopToggle22.textContent = "Включить stopPropagation";
      setSelectionStatus22("stopPropagation снят через ту же ссылку на функцию; обычное всплытие восстановлено.");
    }
  });
}

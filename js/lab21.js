/* ======================================================================
   js/lab21.js — динамический редактор элементов DOM (ЛР № 21)
   Кулинарная мастерская, вариант 6: мастер-классы, набор открыт/закрыт.
   ====================================================================== */

const form21 = document.getElementById("form21");
const input21 = document.getElementById("title21");
const submit21 = document.getElementById("submit21");
const cancel21 = document.getElementById("cancel21");
const list21 = document.getElementById("list21");
const count21 = document.getElementById("count21");
const empty21 = document.getElementById("empty21");
const status21 = document.getElementById("status21");

let nextId21 = 1;
let editingEntry21 = null;

function makeEntry21(title, isOpen = true, id = String(nextId21++)) {
  const item = document.createElement("li");
  item.classList.add("masterclass-entry21");
  item.dataset.id = id;
  item.dataset.status = isOpen ? "open" : "closed";
  item.classList.toggle("closed", !isOpen);

  const titleNode = document.createElement("span");
  titleNode.classList.add("entry-title21");
  // textContent treats user-provided markup as literal text (not HTML).
  titleNode.textContent = title;

  const state = document.createElement("span");
  state.classList.add("entry-state21");
  state.textContent = isOpen ? "Набор открыт" : "Набор закрыт";

  const controls = document.createElement("div");
  controls.classList.add("array-controls", "entry-controls21");
  controls.append(
    makeButton21("edit", "Изменить"),
    makeButton21("toggle", isOpen ? "Закрыть набор" : "Открыть набор"),
    makeButton21("delete", "Удалить")
  );
  item.append(titleNode, state, controls);
  return item;
}

function makeButton21(action, label) {
  const button = document.createElement("button");
  button.type = "button";
  button.classList.add("btn", "btn-secondary");
  button.dataset.action = action;
  button.textContent = label;
  return button;
}

function updateList21(message = "") {
  const count = list21.children.length;
  if (count21) count21.textContent = `Мастер-классов в списке: ${count}.`;
  if (empty21) empty21.hidden = count !== 0;
  if (status21) status21.textContent = message;
}

function resetEditor21({ clearForm = true } = {}) {
  editingEntry21 = null;
  if (clearForm) form21.reset();
  submit21.textContent = "Добавить мастер-класс";
  cancel21.hidden = true;
}

if (form21 && input21 && submit21 && cancel21 && list21) {
  // Стартовые записи — демонстрационные данные, хранящиеся только в текущей странице.
  list21.append(
    makeEntry21("Итальянская кухня: паста своими руками", true),
    makeEntry21("Домашняя выпечка: хлеб на закваске", true),
    makeEntry21("Десерты без выпечки", false)
  );

  form21.addEventListener("submit", event => {
    event.preventDefault();
    const title = input21.value.trim();
    if (!title) {
      updateList21("Введите название мастер-класса.");
      input21.focus();
      return;
    }
    if (title.length > 80) {
      updateList21("Название не должно превышать 80 символов.");
      input21.focus();
      return;
    }

    if (editingEntry21) {
      const titleNode = Array.from(editingEntry21.children)
        .find(child => child.classList.contains("entry-title21"));
      if (titleNode) titleNode.textContent = title;
      resetEditor21();
      updateList21("Изменения сохранены.");
    } else {
      list21.append(makeEntry21(title));
      form21.reset();
      updateList21("Мастер-класс добавлен.");
    }
  });

  cancel21.addEventListener("click", () => {
    resetEditor21();
    updateList21("Редактирование отменено; список не изменён.");
  });

  // Делегированный обработчик работает и для карточек, созданных позднее.
  list21.addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest("button[data-action]");
    if (!button || !list21.contains(button)) return;
    const item = button.closest("li");
    if (!item || item.parentElement !== list21) return;

    const action = button.dataset.action;
    const titleNode = Array.from(item.children)
      .find(child => child.classList.contains("entry-title21"));
    const title = titleNode ? titleNode.textContent : "Мастер-класс";

    if (action === "edit") {
      editingEntry21 = item;
      input21.value = title;
      submit21.textContent = "Сохранить изменения";
      cancel21.hidden = false;
      updateList21(`Редактируется: «${title}».`);
      input21.focus();
      return;
    }

    if (action === "toggle") {
      const isOpen = item.dataset.status !== "open";
      item.dataset.status = isOpen ? "open" : "closed";
      item.classList.toggle("closed", !isOpen);
      const state = Array.from(item.children)
        .find(child => child.classList.contains("entry-state21"));
      if (state) state.textContent = isOpen ? "Набор открыт" : "Набор закрыт";
      button.textContent = isOpen ? "Закрыть набор" : "Открыть набор";
      updateList21(`Для мастер-класса «${title}» набор ${isOpen ? "открыт" : "закрыт"}.`);
      return;
    }

    if (action === "delete") {
      const wasEditing = editingEntry21 === item;
      item.remove();
      if (wasEditing) resetEditor21();
      updateList21(`Мастер-класс «${title}» удалён.`);
    }
  });

  updateList21("Можно добавить, изменить, закрыть/открыть набор или удалить мастер-класс.");
}

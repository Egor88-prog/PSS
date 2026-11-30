"use strict";

/* ==========================================================================
   Лабораторная работа № 9
   Кулинарная мастерская (вариант 6)
   Сценарий DHTML: обработка событий click, input, change, submit
   ========================================================================== */

// 1. Раскрывающийся информационный блок: перечень продуктов для мастер-класса (пункт 3, инд. задание 6, click)
const toggleProductsBtn = document.querySelector("#toggle-products") || document.querySelector("#toggle9");
const productsInfo = document.querySelector("#products-info") || document.querySelector("#help9");

if (toggleProductsBtn && productsInfo) {
  toggleProductsBtn.addEventListener("click", function () {
    const isHidden = productsInfo.hidden;
    productsInfo.hidden = !isHidden;
    toggleProductsBtn.setAttribute("aria-expanded", String(isHidden));
    toggleProductsBtn.textContent = isHidden
      ? "Скрыть перечень продуктов для мастер-класса"
      : "Показать перечень продуктов для мастер-класса";
  });
}

// 2. Предварительный просмотр введённого имени участника (пункт 4, input)
const participantNameInput = document.querySelector("#participant-name") || document.querySelector("#name9");
const namePreview = document.querySelector("#name-preview");
const preview9 = document.querySelector("#preview9");
const summaryName = document.querySelector("#preview-summary-name");

if (participantNameInput) {
  participantNameInput.addEventListener("input", function () {
    const value = participantNameInput.value;
    const displayText = value.trim() !== ""
      ? "Предварительный просмотр имени: " + value
      : "Предварительный просмотр имени: не указано";

    if (namePreview) {
      namePreview.textContent = displayText;
    }
    if (preview9) {
      preview9.textContent = "Участник: " + value;
    }
    if (summaryName) {
      summaryName.textContent = value.trim() !== ""
        ? "Имя участника: " + value
        : "Имя участника: не указано";
    }
  });
}

// 3. Выбор блюда из списка select и отображение в отдельном абзаце (пункт 6, change)
const dishSelect = document.querySelector("#dish");
const dishPreview = document.querySelector("#dish-preview");
const summaryDish = document.querySelector("#preview-summary-dish");

if (dishSelect) {
  dishSelect.addEventListener("change", function () {
    const selectedIndex = dishSelect.selectedIndex;
    const selectedOption = selectedIndex >= 0 ? dishSelect.options[selectedIndex] : null;
    const hasValue = dishSelect.value !== "";

    const displayText = hasValue && selectedOption
      ? "Выбранное блюдо: " + selectedOption.text
      : "Выбранное блюдо: блюдо пока не выбрано";

    if (dishPreview) {
      dishPreview.textContent = displayText;
    }
    if (summaryDish) {
      summaryDish.textContent = displayText;
    }
  });
}

// 4. Переключение CSS-класса тематической карточки по кнопке (пункт 7, click)
const toggleCardBtn = document.querySelector("#toggle-card-btn");
const workshopCard = document.querySelector("#workshop-card");

if (toggleCardBtn && workshopCard) {
  toggleCardBtn.addEventListener("click", function () {
    const isHighlighted = workshopCard.classList.toggle("is-highlighted");
    toggleCardBtn.setAttribute("aria-pressed", String(isHighlighted));
    toggleCardBtn.textContent = isHighlighted
      ? "Снять выделение карточки"
      : "Выделить карточку мастер-класса";
  });
}

// 5. Обработка отправки формы без перезагрузки страницы (пункт 5, submit)
const signupForm = document.querySelector("#signup-form") || document.querySelector("#form9");
const formFeedback = document.querySelector("#form-feedback");
const emailInput = document.querySelector("#participant-email");
const portionsInput = document.querySelector("#portions");

if (signupForm) {
  signupForm.addEventListener("submit", function (event) {
    // Отменяем стандартную отправку страницы
    event.preventDefault();

    const nameValue = participantNameInput ? participantNameInput.value.trim() : "";
    const emailValue = emailInput ? emailInput.value.trim() : "";
    const portionsValue = portionsInput ? portionsInput.value.trim() : "";
    const dishValue = dishSelect ? dishSelect.value : "";
    const dishText = dishSelect && dishSelect.selectedIndex > 0
      ? dishSelect.options[dishSelect.selectedIndex].text
      : "";

    // Проверка заполнения обязательных полей (валидация)
    if (nameValue === "") {
      if (formFeedback) {
        formFeedback.hidden = false;
        formFeedback.className = "form-feedback error";
        formFeedback.textContent = "Ошибка отправки: введите имя участника (поле не должно быть пустым или состоять только из пробелов).";
      }
      if (preview9) {
        preview9.textContent = "Введите имя, а не пробелы.";
      }
      if (participantNameInput) {
        participantNameInput.focus();
      }
      return;
    }

    if (nameValue.length < 2) {
      if (formFeedback) {
        formFeedback.hidden = false;
        formFeedback.className = "form-feedback error";
        formFeedback.textContent = "Ошибка отправки: имя участника должно содержать не менее 2 символов.";
      }
      if (participantNameInput) {
        participantNameInput.focus();
      }
      return;
    }

    if (dishValue === "") {
      if (formFeedback) {
        formFeedback.hidden = false;
        formFeedback.className = "form-feedback error";
        formFeedback.textContent = "Ошибка отправки: пожалуйста, выберите блюдо для мастер-класса из списка.";
      }
      if (dishSelect) {
        dishSelect.focus();
      }
      return;
    }

    // Успешный вывод данных без перезагрузки страницы
    const successMsg =
      "Заявка успешно подготовлена и подтверждена! Участник: " + nameValue +
      " | Выбранное блюдо: " + dishText +
      (portionsValue ? " | Количество порций: " + portionsValue : "") +
      (emailValue ? " | Почта: " + emailValue : "") +
      ". Ждём вас на занятии кулинарной мастерской!";

    if (formFeedback) {
      formFeedback.hidden = false;
      formFeedback.className = "form-feedback success";
      formFeedback.textContent = successMsg;
    }
    if (preview9) {
      preview9.textContent = "Заявка подготовлена: " + nameValue;
    }
  });

  signupForm.addEventListener("reset", function () {
    setTimeout(function () {
      if (namePreview) {
        namePreview.textContent = "Предварительный просмотр имени: не указано";
      }
      if (preview9) {
        preview9.textContent = "";
      }
      if (summaryName) {
        summaryName.textContent = "Имя участника: не указано";
      }
      if (dishPreview) {
        dishPreview.textContent = "Выбранное блюдо: блюдо пока не выбрано";
      }
      if (summaryDish) {
        summaryDish.textContent = "Выбранное блюдо: блюдо пока не выбрано";
      }
      if (formFeedback) {
        formFeedback.hidden = true;
        formFeedback.textContent = "";
        formFeedback.className = "form-feedback";
      }
    }, 0);
  });
}

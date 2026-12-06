Кулинарная мастерская — вариант 6.
Лабораторная работа № 19: Применение методов доступа к элементам
HTML-страницы средствами DOM.
(Продолжение лабораторных работ № 1–18; модульная структура ESM сохранена).

Индивидуальное задание (вариант 6, две категории data-kind):
Рецепты; main и dessert.

Запуск сайта:
    ES-модули не работают по протоколу file://, поэтому откройте проект
    через локальный HTTP-сервер:

    Windows:   py -m http.server 8000 --bind 127.0.0.1
    Linux:     python3 -m http.server 8000 --bind 127.0.0.1
    (затем http://127.0.0.1:8000, остановка — Ctrl+C)

Структура проекта:
    index.html         главная страница: ... панель BOM (ЛР18), картотека рецептов (ЛР19)
    form.html          страница с формой записи (ЛР9), калькулятором (ЛР10) и типами (ЛР11)
    about.html         описание проекта, отчёты по лабораторным работам
    js/lab14.js        сценарий работы № 14 (не переносился в модули)
    js/data.js         МОДУЛЬ ДАННЫХ: masterClasses, masterClassData16
    js/model.js        МОДУЛЬ МОДЕЛИ: export class Lesson15, export class MasterClass15
    js/service.js      МОДУЛЬ ЗАГРУЗКИ
    js/ui.js           МОДУЛЬ ИНТЕРФЕЙСА: export default render(root, items) и др.
    js/main.js         ТОЧКА ВХОДА: импортирует js/lab18.js и js/lab19.js
    js/help.js         динамический модуль справки (ЛР17)
    js/lab18.js        МОДУЛЬ BOM (ЛР18): панель браузера, hash-навигация, matchMedia
    js/lab19.js        МОДУЛЬ DOM (ЛР19): поиск и выделение карточек, сравнение методов и коллекций
    styles.css         скомпилированная таблица стилей (сборка: npm run build)
    scss/              исходные файлы SCSS (правило .found добавлено в _components.scss)

Подключение сценариев:
    index.html подключает js/lab14.js (классический, defer) и js/main.js
    единственным тегом <script type="module">. js/lab18.js и js/lab19.js
    подключаются из main.js строками import "./lab18.js" / import "./lab19.js";
    обычных <script> для них нет.

Реализованный функционал в ЛР № 19 (файл js/lab19.js, разметка в секции
#recipes19, поиск ограничен контейнером #catalog19):
1. Выбран тематический каталог — рецепты (вариант 6): добавлены пять
   карточек <article class="card" data-kind="..."> (3 × main, 2 × dessert)
   с общим классом и атрибутом data-kind (пункты 1, 2). У контейнера
   уникальный id catalog19; есть поле поиска #search19, счётчик #count19
   (role="status"), отдельный счётчик категорий #kind-count19.
2. Получение элементов (пункт 3): поле — getElementById("search19"),
   первая карточка — catalog19.querySelector(".card"),
   все карточки — catalog19.querySelectorAll(".card").
3. Поиск без учёта регистра по тексту карточки (toLocaleLowerCase);
   совпадения выделяются классом .found (outline: 2px solid #245b87 —
   правило задано в scss/_components.scss и пересобрано в styles.css).
   Пустой запрос снимает выделение; обработчик на событие input
   повторяет поиск при каждом вводе (пункт 4).
4. Карточки одной категории — селектором атрибута [data-kind="main"|"dessert"];
   их число выводится в #kind-count19 отдельно от общего количества (пункт 5).
5. Живая HTMLCollection (catalog19.getElementsByClassName("card")) против
   статического NodeList (querySelectorAll): кнопка #probe19 добавляет
   временную карточку, сравнивает lengths обоих коллекций, затем удаляет
   её; lengths выводятся в #probe-output19. Тот же опыт выполняется
   при загрузке страницы и печатается в консоль (пункт 6).
6. getElementsByTagName("article") + Array.from(...).map(h3); проверены
   отсутствующий id (getElementById возвращает null) и селектор без
   совпадений (querySelectorAll возвращает пустой NodeList с length 0,
   а не null) (пункт 7).
7. Поиск внутри #catalog19 не выделяет похожие .card других разделов
   (карточки ЛР14/15/видимых блоков): обработчик использует контейнер,
   а не document; сравнение document-wide и scoped counts выводится
   в отчёт (пункт 8).
8. Отчёт «ИССЛЕДОВАНИЕ ДОСТУПА К ЭЛЕМЕНТАМ DOM (ЛР № 19)» выводится
   в консоль и в раскрывающийся блок #dom-research-panel.
9. Сохранены все функции ЛР12–18; обёртка .found добавлена без изменения
   остальных правил; about.html не изменялся.

Сборка стилей SCSS:
Node.js и npm должны быть предварительно установлены.

Восстановление зависимостей:
    npm ci

Разовая сборка styles.css:
    npm run build
    (или: npx sass --no-source-map scss/styles.scss styles.css)

Режим наблюдения:
    npm run watch

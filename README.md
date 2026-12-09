# QA Back-End — Resume Book

Резюмета на лекциите: таб = занятие, карти = подтеми.

Сайтът е само HTML, CSS и JavaScript — без Node, Vite или build стъпка.

Покрити занятия от PDF презентациите в тази папка:

- Data Formats — JSON, YAML, XML
- Containers, Docker, Docker Compose
- Unit Testing with Mocking
- Mutation Testing — мутанти и Stryker
- Web Services — HTTP, REST, auth и Swagger
- API Testing with Postman — заявки, скриптове и среди
- API Testing with C# — RestSharp, JSON и NUnit
- Performance Testing — видове товар, метрики и инструменти
- Continuous Integration — пайплайн, GitHub Actions и Jenkins
- Logging and Reporting — логове, TRX, артефакти и Allure

Покрити практики:

- Exam Prep I с Postman и Newman
- Упражнение JMeter
- Упражнение k6
- Exam Prep I с RestSharp и GitHub Actions

## Какво качваш в GitHub

**Да:**

- `index.html`
- `css/`
- `js/` (`lectures.js` и `lectures-more.js` са резюметата, `practice.js` е каталогът на подготовката, `sheets.js` и `sheets-more.js` са текстът на задачите с насоки и решения, `markdown.js` ги рендира, `app.js` е логиката)
- `.nojekyll`
- `.gitignore`
- `README.md`
- `.github/workflows/pages.yml`

**Не:**

- PDF презентациите — съдържанието вече е обобщено в `js/lectures.js`

## GitHub Pages

1. Качи файловете в `main`.
2. В репото: **Settings → Pages → Source → GitHub Actions**.
3. След минута-две сайтът е на адреса на Pages.

При всяко следващо качване в `main` сайтът се обновява сам.

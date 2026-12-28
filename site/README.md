# Сайт NomList (nomlist.app)

- index.html, style.css, site.js: страница. text.js: тексты на 9 языках. Язык берётся из адреса (/de/), ссылки (?l=de), прошлого выбора или браузера, иначе английский.
- de/, en/, ru/ и другие папки языков, sitemap.xml, robots.txt: собирает `node src/langs.mjs`. Руками не править, запускать после любой правки index.html или text.js.
- `PT` в site.js: номер для меток App Store (App Store Connect, ссылка кампании). Пока пусто, ссылки обычные.
- hero3d.js: живая заставка, собирается из src/ командами `npm i` и `npm run scene`.
- data/parse.js, data/shop.js: справочник товаров, разбор фраз и девять бесплатных рецептов из приложения. Рецепты Pro сюда не класть, репозиторий открытый.
- Всё лежит здесь же: ни шрифтов Google, ни счётчиков. Единственный внешний адрес: приёмник формы в Impressum (contact-form.js), общий с sideeyeai.app; он принимает сообщения только с nomlist.app, с localhost не работает.
- `NEXT` в site.js включает метку «скоро» у сохранённых меню. Сейчас false: 1.4.1 вышла в App Store 28.12.2026.
- data/menu.js: граммы и единицы для недели меню, собирается из приложения скриптом menu.ts (файлы проекта, site/tools).

## Как открыть обновление

В impressum.html вместо адреса стоят {{STRASSE}} и {{PLZ_ORT}}, чтобы домашний адрес не лежал в открытом репозитории. Перед выкладкой подставить его в копии папки (взять с https://nomlist.app/impressum), затем в этой копии `npx wrangler deploy` на компьютере, где выполнен вход в Cloudflare. Копию с адресом не коммитить.

Проект в Cloudflare: `nomlist-site`. Не трогать `nomlist-sync` и адрес nomlist.workers.dev (общий список в приложении). Не ставить nomlist.app как свой домен в GitHub Pages: старые адреса gamezal.github.io/nomlist-pages начнут перенаправляться, а на них ссылаются магазины и приложение.

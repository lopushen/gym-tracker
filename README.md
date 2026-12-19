# Gym Tracker (lopushen)

Мобильный интерактивный трекер тренировок под сплит **Верх / Низ / Всё тело** с точной привязкой к тренажёрам зала, видео-разборами техники на YouTube, встроенным таймером отдыха, сохранением рабочих весов в `localStorage` и поддержкой нескольких профилей.

**Демо (после деплоя на GitHub Pages):** `https://lopushen.github.io/gym-tracker/`

## Структура репозитория

```text
gym-tracker/
├── .github/
│   └── workflows/
│       └── ci-cd.yml          # Проверка JS-синтаксиса + автодеплой на GitHub Pages
├── src/
│   ├── css/
│   │   └── styles.css         # Стили (мобильный интерфейс, тёмная тема)
│   └── js/
│       ├── app.js             # Логика таймера, подходов, профилей и localStorage
│       └── data/
│           └── programs.js    # Программы, тренажёры, настройки и ссылки на YouTube
├── index.html                 # Главная страница
├── manifest.json              # Настройки PWA для установки на экран «Домой»
├── package.json               # Скрипт проверки синтаксиса
└── README.md
```

## Быстрый старт и деплой на GitHub Pages

Перед первым деплоем администратор репозитория должен открыть **Settings → Pages → Build and deployment → Source** и выбрать **GitHub Actions**. Обычный `GITHUB_TOKEN` не может включить Pages автоматически.

```bash
git init
git add .
git commit -m "feat: initial gym tracker structure with CI/CD"
git branch -M main
git remote add origin https://github.com/lopushen/gym-tracker.git
git push -u origin main
```

Если первый деплой завершился ошибкой до настройки Pages, после выбора источника повторно запустите workflow в **Actions → CI/CD Gym Tracker → Run workflow**, выбрав ветку `main`. Для уже завершённого запуска также можно выбрать **Re-run all jobs**.

## Как добавлять новые профили и программы

Все программы тренировок вынесены в `src/js/data/programs.js`. После редактирования и пуша в ветку `main` сайт обновится автоматически через ~30 секунд. Локальные веса и история пользователей в `localStorage` при этом сохраняются.

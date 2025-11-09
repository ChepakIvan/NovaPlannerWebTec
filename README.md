# React + Cypress Starter

Готовий мінімальний шаблон React-проєкту з:
- Husky git-hooks (pre-commit з lint-staged)
- ESLint + Prettier
- Cypress: компонентні та e2e-тести
- React Router, Zustand (для демо-стору)
- Vite (швидкий девсервер і білд)

## Швидкий старт
```bash
npm i
npm run dev
```
В іншому терміналі відкрий Cypress:
```bash
npm run test:e2e:open
npm run test:ct:open
```

## Скрипти
- `npm run dev` — локальний запуск
- `npm run build` — продакшн білд
- `npm run preview` — перевірити білд локально
- `npm run lint` / `npm run format` — перевірка та форматування
- `npm run test:e2e` — e2e у CI/голові
- `npm run test:ct` — компонентні у CI/голові

## Git hooks
Husky вмикається автоматично через `npm i` (скрипт `prepare`). На pre-commit запускається `lint-staged`:
- ESLint з autofix для `*.{js,jsx}`
- Prettier для `*.{json,md,css}`

## Структура
```
src/
  pages/       # сторінки (routing)
  shared/      # спільні UI-компоненти
  store/       # стан (zustand)
  main.jsx     # вхід
  App.jsx
cypress/
  component/   # компонентні тести
  e2e/         # e2e тести
```

## Звіт (REPORT.md)
Див. файл REPORT.md з шаблоном розділів.
"�������� ��?� NovaPlanner" 

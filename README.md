Проект больница

Это учебный проект на React. Есть вкладки: пациенты, врачи, записи на прием.

1. Что используется

React
Redux Toolkit
React Redux
React Query
Axios

2. Как запустить

npm install
npm run dev

3. Архитектура

После рефакторинга структура сделана по Feature-Sliced Design.
Подробное описание лежит в файле ARCHITECTURE.md.

Основные папки в src:

app
pages
widgets
shared

4. Где хранится состояние

Глобальное состояние хранится в Redux.
Store лежит в src/app/store.

5. Где лежит API

API лежит в src/shared/api.


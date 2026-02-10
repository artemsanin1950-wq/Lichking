Правила именования

1. Стиль имен файлов

В проекте используется camelCase для файлов с логикой и kebab-case не используется.
Для React компонентов используется PascalCase и файл называется так же, как компонент.

Примеры
PatientCard.jsx
appointmentsSlice.js
appointmentsSelectors.js

2. Компоненты

PascalCase
Пример: HospitalPage, PatientsWidget

3. Функции и переменные

camelCase
Пример: loadPatients, selectedPatientId

4. Хуки

camelCase и префикс use
Пример: usePatients, useAppointments

5. Константы

SCREAMING_SNAKE_CASE
Пример: API_BASE_URL

6. Redux

Slice: <name>Slice.js
Reducer: <name>Reducer
Actions: глагол + сущность, например setSelectedPatient, clearError
Thunk: глагол + сущность, например loadPatients, addAppointment



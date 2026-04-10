# Advanced Frontend Engineer Challenge

Реализация auth-flow (регистрация, авторизация, восстановление пароля) для тестового проекта Orbitto Service с использованием [предоставленного дизайна](https://www.figma.com/design/31KetUbya482vMSGgyiNIf/Orbitto-%7C-Service--Copy-?node-id=102-12806&t=TMlkJ3c3j3vJF5fb-4) и [backend API](https://github.com/telman03/engineer-challenge).

## Стек технологий

На этапе анализа рассматривался вариант использования `next.js` в связке с `next-auth`, что позволило бы достаточно быстро реализовать базовый auth-flow “из коробки”. Однако такой подход скрывает значительную часть инженерных решений (работа с состояниями, обработка ошибок, контроль над API-слоем), которые являются ключевыми для данного задания. В связи с этим было принято решение реализовать клиентскую часть более явно, с фокусом на управляемость, расширяемость и прозрачность архитектуры. Итоговый стек:

- **React** - базовый UI-слой
- **React Router v7 + @react-router/fs-routes** — управление роутингом и навигацией (используется файловая система)
- **React Hook Form + Zod** — работа с формами и валидация
- **Tailwind CSS** — стилизация и контроль UI через utility-first подход
- **Apollo Client** — работа с API, управление серверным состоянием и кешированием
- **Vitest + react testing library** - тестирование компонентов
- **Playwright** - тестирование e2e сценариев

## Запуск проекта

Перед запуском убедитесь, что у вас установлены:
- Node.js **v24+**
- Yarn **v1.22+**
- Docker (для запуска backend)

**Запуск backend:**

Проект использует backend из следующего форка: 

https://github.com/AlmasLiq/frontend-engineer-challenge 

```
git clone https://github.com/telman03/engineer-challenge.git backend
cd backend
docker compose up --build
```

После запуска backend будет доступен по адресу:
```
http://localhost:8080/graphql
```

**Запуск frontend:**

```
git clone https://github.com/romaaan-ur/frontend-engineer-challenge.git
cd frontend-engineer-challenge
yarn install
yarn run dev
```

После запуска frontend будет доступен по адресу:
```
http://localhost:8080/graphql
```

## Backend интеграция

Backend интегрирован через ``****.gql`` файлы в которых описана логика запроса, используемые операции:

```
mutation Login($email: String!, $password: String!) {
  login(email: $email, password: $password) {
    accessToken
    refreshToken
    user {
      id
      email
      status
    }
  }
}

mutation Register($email: String!, $password: String!) {
  register(email: $email, password: $password) {
    id
    email
    status
  }
}

mutation RequestPasswordReset($email: String!) {
  requestPasswordReset(email: $email) {
    success
    token
  }
}

mutation ResetPassword($email: String!, $token: String!, $newPassword: String!) {
  resetPassword(email: $email, token: $token, newPassword: $newPassword)
}

query Me {
  me {
    id
    email
    status
  }
}

```

## Архитектура проекта

В проекте используется подход **Feature-Sliced Design (FSD)** с явным разделением на слои и зонами ответственности.

Основная цель — обеспечить:
- масштабируемость
- переиспользуемость
- изоляцию бизнес-логики
- предсказуемую структуру проекта

```
src/
  entities/         # бизнес-сущности (например: auth, user)  
    [entity]/       
      model         # бизнес-логика и состояние
      api           # работа с API, связанная с сущностью
      ui            # ui компоненты сущности
  features/         # пользовательские сценарии (login, register, reset-password)
    [feature]
      model         # логики сценария, валидация формы
      api           # API-запросы уровня фичи (если требуется)
      ui            # ui фичи (формы, кнопки и т.д.)
  pages/            # роутинг приложения
    route.tsx       # описание роутов с использованием @react-router/fs-routes
  shared/           # переиспользуемый базовый слой
    api             # конфигурация API-клиента
    lib             # вспомогательные функции
    ui              # базовые UI-компоненты (UI-kit)
tests/
  e2e/              # end-to-end тесты пользовательских сценариев
```

## Auth flow

В процессе анализа доступных backend-решений на GraphQL не было найдено варианта, который одновременно обеспечивал бы:
- корректную работу с безопасностью (в частности refresh token)
- удобный developer experience (прозрачная и консистентная schema)
- готовность к запуску в Docker контейнере без доработок

В связи с этим было принято решение реализовать **backend-for-frontend (BFF)** слой в виде прокси на route `/graphql`.

**Работа с refresh токеном**
- Refresh token возвращается сервером через заголовок: `Set-Cookie: refresh-token`
- Хранение токена делегировано браузеру (httpOnly cookie), что снижает риск XSS-атак
- Клиентская часть не имеет прямого доступа к refresh token

**Защита роутов**

Для защиты приватных маршрутов используется guard-логика на уровне роутинга:

- Проверка наличия `refresh-token` в cookie выполняется в loader функции `_auth`
- При отсутствии/невалидности токена происходит автоматический редирект на `/signin`
- Таким образом обеспечивается централизованный контроль доступа к защищённым страницам

## Тестирование
### Unit / Component тесты

Покрывают ключевые UI-компоненты на уровне ``feature``, в первую очередь формы.

Основной фокус:
- корректность передачи данных
- валидация пользовательского ввода
- обработка состояний формы

**Доступные команды:**

- `test:unit:ui` — запуск тестов в интерактивном режиме
- `test:unit:run` — запуск тестов в CLI режиме


### E2E тестирование

E2E тесты покрывают пользовательские сценарии на уровне приложения.

В качестве примера реализован сценарий регистрации пользователя:
- проверка корректности ввода `email`, `password`, `confirmPassword`
- проверка валидации полей
- проверка успешного прохождения flow

**Доступные команды:**

- `test:e2e:ui` — запуск в интерактивном режиме
- `test:e2e:run` — запуск в headless режиме

## Trade-offs
- `/dashboard` 
  - cтраница оставлена в упрощённом виде
  - в production-версии потребуется реализация виртуализированного списка для оптимизации производительности при работе с большими наборами данных
- обработка ошибок backend
  - маппинг ошибок основан на поле `message` без строгой типизации
  - упрощает интеграцию на текущем этапе, но снижает надёжность и предсказуемость обработки ошибок
- e2e тесты
  - в текущей реализации тесты не используют предварительную подготовку данных через API
  - в production-подходе следует добавить создание тестового пользователя перед выполнением сценариев (signin / forgot password) для повышения стабильности тестов

## В следующих сериях
- **UI-kit и дизайн-система**
  - добавление Storybook для изоляции и документирования компонентов
  - упрощение переиспользования и тестирования UI
- **Работа с авторизацией**
  
  Расширение логики Apollo Client:
  - обработка истечения access/refresh токенов
  - обработка race conditions и защита от устаревших (stale) запросов

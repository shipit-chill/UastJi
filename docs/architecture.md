# Архитектура UastJi

Документ описывает слои приложения и правила, по которым добавляется новый код.

## Общая схема

```text
Browser
  │
  ├── App Router pages (src/app)
  │     ├── server components → server queries
  │     └── client components → server actions
  │
  ├── route handlers (src/app/api)
  │     └── cron / auth
  │
  └── services (services)
        └── доменная логика без HTTP и сессии
```

## Слои

### `src/app`

Маршруты, страницы и компоненты. Здесь допустимы:

- чтение данных через `src/server/queries`;
- вызов server actions;
- клиентские компоненты с состоянием и событиями.

Страница по умолчанию серверная. `"use client"` добавляется только там, где
нужны состояние, эффекты или обработчики событий.

### `src/server/queries`

Функции чтения. Каждая функция, которая возвращает данные пользователя,
обязательно принимает `ownerId` первым аргументом. Это делает невозможным
запрос без фильтра по владельцу.

Пример: `getClientsPage(ownerId, query)` и `getClientPageData(ownerId, clientId)`.

### `src/lib/auth`

- `getCurrentUser()` — мягкая проверка для рендера, возвращает результат.
- `requireUser()` — строгая проверка, бросает `UnauthorizedError`.
- `getActionUser()` — обёртка для server actions, возвращает `null` вместо
  исключения.

Новый server action не должен сам вызывать `auth()` или придумывать проверку.

### `services`

Доменная логика: создание уведомлений, доставка, шаблоны писем. Слой не
импортирует `getCurrentUser`, `cookies`, `headers` или `next/navigation`.
Данные передаются явно.

### `src/lib/email`

Единая точка отправки писем. Ленивый клиент Resend, idempotency key,
`List-Unsubscribe`, понятная ошибка при отсутствии ключа.

### `src/schema`

Zod-схемы по доменам:

- `auth.ts` — вход и регистрация;
- `clients.ts` — клиенты и поиск;
- `memberships.ts` — абонементы и занятия;
- `pagination.ts` — страницы;
- `history.ts` — вкладки истории.

### `prisma/schema`

Split-схема: `schema.prisma` содержит generator и datasource, остальные файлы —
по одной модели. Путь к папке задан в `prisma.config.ts`.

## Поток запроса

### Чтение страницы

1. Server component получает `params` или `searchParams`.
2. Вызывает `requireUser()` или `getCurrentUser()`.
3. Передаёт `ownerId` в query-функцию.
4. Query возвращает данные или `null`.
5. Страница вызывает `notFound()` для отсутствующих данных.

### Мутация

1. Клиентский компонент вызывает server action.
2. Action валидирует вход через Zod.
3. Action получает пользователя через `getActionUser()`.
4. Action выполняет запись в `prisma.$transaction`, если меняется несколько
   таблиц.
5. Action вызывает `revalidatePath`.
6. Action возвращает `FormState` с ошибкой или успехом.

### Email

1. Cron создаёт `Notification` со статусом `pending`.
2. `sendPending()` выбирает записи и вызывает `deliver()`.
3. `deliver()` находит получателя по `notification.userId`.
4. `emailTransport` строит письмо шаблоном и вызывает `sendEmail()`.
5. При ошибке увеличивается `attempts`; после `MAX_ATTEMPTS` статус `failed`.

## Ошибки

- Ожидаемая ошибка формы → `FormState` с текстом для пользователя.
- Нет данных → `notFound()`.
- Нет авторизации → `UnauthorizedError` / редирект.
- Неожиданная ошибка → логирование и общий текст без внутренних деталей.

## Безопасность

- Все security headers заданы в `next.config.ts`.
- CSP включён в режиме `Report-Only`, чтобы не ломать приложение.
- `proxy.ts` защищает `/dashboard/*`.
- Каждый query и action дополнительно проверяет `ownerId`.

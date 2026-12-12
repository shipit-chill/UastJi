# Контент и тексты UastJi

В этой папке лежат **все пользовательские тексты интерфейса** в виде JSON-конфигов.
Компоненты не должны содержать захардкоженные подписи, заголовки, подсказки и
тексты ошибок — они берут их отсюда.

Такое разделение позволяет:

- менять тексты без правок компонентов;
- держать единый словарь терминов (клиент, абонемент, посещение);
- переиспользовать общие строки (кнопки, статусы, ошибки);
- позже добавить вторую локаль, заменив только JSON-файлы.

---

## Структура

```
src/content/
├── README.md
├── common/           # общие строки для всего приложения
│   ├── actions.json
│   ├── brand.json
│   ├── errors.json
│   ├── footer.json
│   ├── navigation.json
│   ├── statuses.json
│   └── index.ts
├── landing/          # публичный лендинг
│   ├── cta.json
│   ├── features.json
│   ├── footer.json
│   ├── hero.json
│   ├── marquee.json
│   ├── meta.json
│   ├── navigation.json
│   ├── preview.json
│   ├── stats.json
│   ├── steps.json
│   └── index.ts
├── auth/             # вход и регистрация
│   ├── aside.json
│   ├── login.json
│   ├── registration.json
│   └── index.ts
├── dashboard/        # кабинет и его оболочка
│   ├── dashboard.json
│   ├── profile.json
│   ├── quick.json
│   ├── shell.json
│   └── index.ts
├── clients/          # клиенты, профиль, история, 404
│   ├── history.json
│   ├── list.json
│   ├── meta.json
│   ├── notFound.json
│   ├── profile.json
│   └── index.ts
└── notifications/    # уведомления и подписка
    ├── meta.json
    ├── notifications.json
    ├── subscribe.json
    └── index.ts
```

Каждая папка — отдельный домен. Внутри неё JSON-файлы по смыслу, а `index.ts`
собирает их в один объект, чтобы в коде было удобно импортировать:

```tsx
import { landing } from "@/content/landing";

landing.hero.titleLead;
landing.features.items;
```

---

## Как устроены `index.ts`

`index.ts` — это не отдельный источник текстов, а **сборщик**. Он импортирует
JSON-файлы и объединяет их в один объект, сохраняя прежнюю форму данных:

```ts
// src/content/common/index.ts
import brand from "./brand.json";
import navigation from "./navigation.json";

export const common = {
  ...brand,
  ...navigation,
};
```

Поэтому в компонентах по-прежнему можно писать `common.brand.name` или
`common.nav.login`. Сами тексты лежат только в JSON.

> Важно: у каждого JSON-файла есть один или несколько **верхнеуровневых ключей**
> (например `{ "hero": { ... } }`). Именно они и склеиваются в `index.ts`.

---

## Домены и файлы

### `common/`

Общие строки, которые используются на нескольких страницах.

| Файл                 | Ключ                         | Что внутри                                                                 |
| -------------------- | ---------------------------- | -------------------------------------------------------------------------- |
| `brand.json`         | `brand`                      | Название, слоган и описание продукта для метаданных.                        |
| `navigation.json`    | `nav`                        | Подписи навигации: главная, дашборд, клиенты, уведомления, вход, выход.      |
| `actions.json`       | `actions`                    | Тексты кнопок и действий: «Войти», «Сбросить», «Списать занятие» и т. п.     |
| `statuses.json`      | `status`, `membershipStatus`, `unknown` | Статусы отправки, статусы абонементов и заглушки «неизвестно».   |
| `errors.json`        | `notificationsToast`, `errors` | Заголовок и регион тоста с ошибкой, тексты ошибок по умолчанию.            |
| `footer.json`        | `footer`                     | Копирайт и подпись в подвале.                                              |

```tsx
import { common } from "@/content/common";

common.actions.start; // «Начать бесплатно»
common.membershipStatus.active; // «Активен»
common.errors.default; // текст ошибки по умолчанию
```

### `landing/`

Публичная страница `/`. Разбита по секциям, чтобы правки были точечными.

| Файл              | Ключ      | Секция страницы                                         |
| ----------------- | --------- | ------------------------------------------------------- |
| `meta.json`       | `meta`    | `title` и `description` для `<Metadata>`.               |
| `navigation.json` | `nav`     | Пункты верхнего меню.                                   |
| `hero.json`       | `hero`    | Первый экран: заголовок, описание, кнопки, преимущества.|
| `preview.json`    | `preview` | Демо-карточка продукта в герое (клиенты, статистика).    |
| `marquee.json`    | `marquee` | Строка возможностей под героем.                         |
| `features.json`   | `features`| Блок «Возможности» и карточки.                          |
| `stats.json`      | `stats`   | Тёмный блок со статистикой и графиком.                  |
| `steps.json`      | `steps`   | Блок «Как начать» из трёх шагов.                        |
| `cta.json`        | `cta`     | Финальный призыв к регистрации.                         |
| `footer.json`     | `footer`  | Описание и колонки ссылок в подвале лендинга.           |

```tsx
import { landing } from "@/content/landing";

landing.hero.titleAccent; // «в одном месте»
landing.cta.secondary; // «Войти»
```

### `auth/`

Страницы `/login` и `/registration` и общая боковая панель.

| Файл                | Ключ           | Что внутри                                                     |
| ------------------- | -------------- | -------------------------------------------------------------- |
| `login.json`        | `login`        | Заголовок, описание, OAuth-провайдеры, ссылка на регистрацию.    |
| `registration.json` | `registration` | Тексты формы регистрации и подписи полей (`fields`).            |
| `aside.json`        | `aside`        | Цитата, автор, преимущества и мини-статистика на боковой панели. |

```tsx
import { auth } from "@/content/auth";

auth.login.providers.github; // «Продолжить через GitHub»
auth.registration.fields.email.label; // «Email»
```

### `dashboard/`

Кабинет `/dashboard` и оболочка с сайдбаром.

| Файл             | Ключ                   | Что внутри                                                    |
| ---------------- | ---------------------- | ------------------------------------------------------------- |
| `dashboard.json` | `meta`, `kicker`, `title`, `lead` | Заголовок страницы дашборда.                       |
| `profile.json`   | `profile`              | Подписи карточки профиля (имя, email, дата регистрации).       |
| `quick.json`     | `quick`                | Блок «Быстрые действия» и его ссылки.                          |
| `shell.json`     | `sidebar`, `topbar`    | Меню сайдбара, подписи поиска, кнопка меню, роль пользователя. |

```tsx
import { dashboard as dashboardContent } from "@/content/dashboard";

dashboardContent.quick.clients; // «Клиенты»
dashboardContent.topbar.searchPlaceholder;
```

### `clients/`

Список клиентов, профиль клиента, история и экран 404.

| Файл            | Ключ       | Что внутри                                                          |
| --------------- | ---------- | ------------------------------------------------------------------- |
| `meta.json`     | `meta`     | `title` для списка, профиля и истории.                              |
| `list.json`     | `list`     | Список: форма создания, поиск, пагинация, пустые состояния.          |
| `profile.json`  | `profile`  | Профиль: абонементы, посещения, покупки, поля и подтверждения.       |
| `history.json`  | `history`  | История: вкладки, пустые состояния, пагинация.                       |
| `notFound.json` | `notFound` | Экран «Клиент не найден» и кнопки возврата.                          |

```tsx
import { clients as clientsContent } from "@/content/clients";

clientsContent.list.create.submit; // «Записать»
clientsContent.profile.sessions.writeOff; // «Списать занятие (x1)»
```

### `notifications/`

Страница `/dashboard/notifications`.

| Файл                 | Ключ                | Что внутри                                                   |
| -------------------- | ------------------- | ------------------------------------------------------------ |
| `meta.json`          | `meta`              | `title` и `description` страницы.                            |
| `notifications.json` | `kicker`, `title`, `lead`, `historyTitle`, `emptyTitle`, `errorTitle`, `created`, `sent`, `recipient`, `membershipRemaining`, `membershipDeleted` | Заголовки, статусы и подписи истории. |
| `subscribe.json`     | `subscribe`         | Блок email-подписки: состояния, кнопки, «как это работает».   |

```tsx
import { notifications as notificationsContent } from "@/content/notifications";

notificationsContent.subscribe.unsubscribe;
notificationsContent.recipient; // «Получатель»
```

---

## Правила

1. **Не хардкодьте тексты в компонентах.** Любая видимая пользователю строка
   должна лежать в `src/content`.
2. **Общее — в `common`.** Если строка встречается на двух и более страницах,
   выносите её в `common`, а не дублируйте.
3. **Один домен — одна папка.** Новый раздел приложения получает собственную
   папку и `index.ts`.
4. **Ключи не переименовывайте без необходимости.** На них завязаны компоненты.
   При переименовании обновите и `index.ts`, и место использования.
5. **JSON должен быть валидным.** После правок запустите `npm run typecheck` —
   TypeScript проверит форму импортируемых данных.
6. **Тексты без разметки.** В JSON не должно быть JSX/HTML. Если нужна
   подсветка части фразы, храните части отдельными ключами (пример:
   `hero.titleLead` + `hero.titleAccent`).
7. **Склонения и форматирование — в коде.** Даты, числа и окончания
   форматируются в компонентах/утилитах, а не в конфиге.

---

## Как добавить новую страницу

1. Создайте папку `src/content/<page>/`.
2. Разложите тексты по смыслу: `meta.json`, `hero.json`, `faq.json` и т. д.
   В каждом файле — один или несколько верхнеуровневых ключей.
3. Создайте `src/content/<page>/index.ts`:

   ```ts
   import meta from "./meta.json";
   import hero from "./hero.json";

   export const page = {
     ...meta,
     ...hero,
   };
   ```

4. Импортируйте в компоненте:

   ```tsx
   import { page } from "@/content/page";
   ```

5. Запустите `npm run typecheck` и `npm run lint`.

---

## Частые вопросы

**Почему JSON, а не `.ts`?**
JSON нельзя случайно «оживить» логикой, он легко читается не-разработчиками и
удобен для будущего перевода. Сборка и типы обеспечиваются `index.ts`.

**Можно ли импортировать JSON напрямую?**
Технически да. Но используйте `index.ts`-баррели: так форма данных остаётся
стабильной, а импорты — короткими.

**Где тексты ошибок серверных actions?**
В `common/errors.json` и в схемах/actions, где ошибка относится к конкретному
действию. Общие сообщения держите в `common`.

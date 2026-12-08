# ADR 0004: Split-схема Prisma

## Контекст

Все шесть моделей лежали в одном `prisma/schema.prisma`. Для текущего размера
это читаемо, но при росте файл становится свалкой, а конфликты в Git — частыми.

## Решение

Разбить схему по доменам в `prisma/schema/*.prisma`:

- `schema.prisma` — generator и datasource;
- `user.prisma`, `client.prisma`, `membership.prisma`, `session.prisma`,
  `purchase.prisma`, `notification.prisma` — модели.

Путь к папке задан в `prisma.config.ts`.

## Последствия

- Модель и её связи лежат рядом.
- Меньше конфликтов при параллельной работе.
- Команды Prisma работают через `prisma.config.ts`; старый
  `package.json#prisma` не используется.

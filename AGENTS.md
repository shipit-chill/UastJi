<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Правила проекта UastJi

- Не читайте и не изменяйте реальные `.env`, `.env.local` и секреты. Шаблон
  переменных — `.env.example`, валидация — `src/env.ts`.
- Не меняйте `prisma/schema/*.prisma` без новой миграции. Применённые миграции
  в `prisma/migrations` не редактируются.
- Server actions только мутируют данные. Чтение — в `src/server/queries`
  с обязательным `ownerId`.
- Авторизация — через `requireUser()` или `getActionUser()`. Не вызывайте
  `auth()` напрямую в actions.
- `services/*` не импортируют `getCurrentUser`, `cookies`, `headers` и
  `next/navigation`.
- Все письма отправляются через `sendEmail()`. Не создавайте `new Resend()`
  в других файлах.
- Новые константы — в `src/lib/constants.ts`, а не локально в компонентах.
- Новые Zod-схемы — в `src/schema/<domain>.ts`, не в одном общем файле.
- Перед завершением задачи запустите `npm run typecheck` и `npm run lint`.
  Для форматирования — `npm run format`.
- Один diff — одна тема. Переименования, форматирование и исправления
  не смешивайте.
- Не копируйте код из проектов под AGPL. Перенимайте идеи и структуру.

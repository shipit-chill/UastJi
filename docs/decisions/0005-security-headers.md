# ADR 0005: Security headers и CSP Report-Only

## Контекст

Приложение не отдавало security-заголовков. Полноценный CSP сразу в
блокирующем режиме мог сломать Next.js, OAuth и встроенные стили.

## Решение

Добавить в `next.config.ts`:

- `X-Frame-Options: DENY`;
- `X-Content-Type-Options: nosniff`;
- `Referrer-Policy: strict-origin-when-cross-origin`;
- `Permissions-Policy`;
- `Content-Security-Policy-Report-Only`.

CSP сначала работает в режиме отчётов. После проверки логов его можно
перевести в блокирующий режим и убрать `'unsafe-eval'` из production.

## Последствия

- Базовый периметр защищён без риска сломать приложение.
- CSP можно ужесточать постепенно, по реальным отчётам.

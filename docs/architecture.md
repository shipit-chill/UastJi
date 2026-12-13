# UastJi Architecture

This document outlines the application's layers and the rules for adding new code.

## High-Level Overview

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
        └── Domain logic without HTTP or session context
```

## Layers

### `src/app`

Routes, pages, and components. This layer handles:

- Data fetching via `src/server/queries`.
- Invoking server actions.
- Client components with state and event handlers.

Pages are server components by default. `"use client"` is added only where state, effects, or event handlers are required.

### `src/server/queries`

Read-only functions. Every function that returns user data **must** accept `ownerId` as its first argument. This enforces filtering by owner at the database level.

Example: `getClientsPage(ownerId, query)` and `getClientPageData(ownerId, clientId)`.

### `src/lib/auth`

- `getCurrentUser()` — Soft check for rendering, returns the result.
- `requireUser()` — Strict check, throws `UnauthorizedError`.
- `getActionUser()` — Wrapper for server actions, returns `null` instead of throwing.

New server actions must not call `auth()` directly or implement their own auth logic.

### `services`

Domain logic: creating notifications, delivery, and email templates. This layer does not import `getCurrentUser`, `cookies`, `headers`, or `next/navigation`. Data is passed explicitly.

### `src/lib/email`

Single point of truth for sending emails. Features a lazy Resend client, idempotency keys, `List-Unsubscribe` headers, and clear errors if the API key is missing.

### `src/schema`

Zod schemas organized by domain:

- `auth.ts` — Sign-in and registration.
- `clients.ts` — Clients and search.
- `memberships.ts` — Memberships and classes.
- `pagination.ts` — Pagination logic.
- `history.ts` — History tabs.

### `prisma/schema`

Split schema: `schema.prisma` contains the generator and datasource, while other files contain one model each. The folder path is configured in `prisma.config.ts`.

## Request Flow

### Page Read

1. Server component receives `params` or `searchParams`.
2. Calls `requireUser()` or `getCurrentUser()`.
3. Passes `ownerId` to the query function.
4. Query returns data or `null`.
5. Page calls `notFound()` if data is missing.

### Mutation

1. Client component calls a server action.
2. Action validates input using Zod.
3. Action retrieves the user via `getActionUser()`.
4. Action performs writes within `prisma.$transaction` if multiple tables change.
5. Action calls `revalidatePath`.
6. Action returns `FormState` with an error or success message.

### Email

1. Cron creates a `Notification` with status `pending`.
2. `sendPending()` selects records and calls `deliver()`.
3. `deliver()` finds the recipient by `notification.userId`.
4. `emailTransport` builds the email template and calls `sendEmail()`.
5. On error, `attempts` increments; after `MAX_ATTEMPTS`, status becomes `failed`.

## Error Handling

- Expected form errors → `FormState` with user-facing text.
- Missing data → `notFound()`.
- Unauthorized access → `UnauthorizedError` or redirect.
- Unexpected errors → Logging and a generic message without internal details.

## Security

- All security headers are defined in `next.config.ts`.
- CSP is enabled in `Report-Only` mode to avoid breaking the app.
- `proxy.ts` protects `/dashboard/*`.
- Every query and action performs an additional `ownerId` check.

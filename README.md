# UastJi


## The open-source


**UastJi** is a lightweight CRM (Customer Relationship Management) system designed specifically for coaches, personal trainers, and fitness studios. It helps you manage your clients, track memberships, handle class bookings, and automate email reminders — all in one place.



[![site](./.github/assets/main_screen.png)](https://uastji.vercel.app)
# click image to go to the demo 👆


## Features

-   **Client Management:** Keep a detailed database of your clients, their contact information, and history.
-   **Membership & Subscriptions:** Create and manage various membership plans (e.g., 10-session packs, monthly unlimited).
-   **Attendance Tracking:** Easily check-in clients and deduct sessions from their packages.
-   **Automated Email Reminders:** Automatically notify clients when their membership is about to expire.
-   **Modern Dashboard:** A clean and responsive interface to manage your business on the go.
  


## Screenshots

![Client card](./.github/assets/clients.png)

<details>
<summary>View the remaining screenshots (4)</summary>
<br>

![Screen 6](./.github/assets/screen-6.png)
![Screen 4](./.github/assets/screen-4.png)

<h3>Mobile View</h3>

![Screen 5](./.github/assets/screen-5.png)
![Screen 3](./.github/assets/screen-3.png)


</details>

## Tech Stack

-   **Framework:** Next.js 16 (App Router, React Compiler, Turbopack)
-   **Language:** TypeScript 5
-   **UI Library:** React 19
-   **Styling:** Tailwind CSS 4
-   **Database:** PostgreSQL with Prisma 6 ORM
-   **Authentication:** NextAuth v5 (Credentials, GitHub, Google providers)
-   **Email Service:** Resend
-   **Validation:** Zod

## Prerequisites

-   Node.js 22+
-   PostgreSQL 15+
-   npm

## Environment Variables

Copy the template and fill in the values:

```bash
cp .env.example .env
```

### Required

| Variable | Description |
| :--- | :--- |
| `DATABASE_URL` | PostgreSQL connection string |
| `AUTH_SECRET` | NextAuth secret (min 32 chars) |
| `NEXT_PUBLIC_APP_URL` | Public app URL, used in emails |

### Optional

| Variable | Description |
| :--- | :--- |
| `CRON_SECRET` | Bearer token for `/api/cron/daily` |
| `RESEND_API_KEY` | Resend API key; without it, the app works, but emails won't send |
| `RESEND_FROM_EMAIL` | Verified sender email in Resend |
| `AUTH_GOOGLE_*` | Google OAuth credentials |
| `AUTH_GITHUB_*` | GitHub OAuth credentials |

For a full list with comments, see `.env.example`.

## Getting Started

Follow these steps to get the project running locally.

### 1. Installation

```bash
npm install
```
*Note: This automatically runs `prisma generate`.*

### 2. Database Setup

```bash
npm run db:migrate
```

### 3. Run the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

## Database

The database schema is managed by Prisma and is split by domains in `prisma/schema/*.prisma`.

### Common Commands

```bash
npm run db:generate   # Generate the Prisma Client
npm run db:migrate    # Create and apply a migration (dev)
npm run db:deploy     # Apply migrations (production)
npm run db:studio     # Open Prisma Studio
npm run db:format     # Format the schema
npm run db:validate   # Validate the schema
```

Migrations are stored in `prisma/migrations`. Do not edit applied migrations — always create a new one.

## Code Quality

This project follows strict code quality standards.

```bash
npm run typecheck
npm run lint
npm run format:check
```

-   `npm run format`: Formats the code using Prettier with sorted imports.
-   **Tests:** The project currently does not have tests. When adding them, use Vitest and a dedicated `npm test` script.

## Project Structure

```text
src/
  app/              App Router routes
    (auth)/         Login & registration (pathless layout)
    dashboard/      Protected pages
    api/            Route handlers (auth, cron)
  actions/          Shared Server Actions
  auth/             NextAuth configuration
  components/ui/    Reusable UI primitives
  lib/              Utilities (auth, email, dates, constants)
  schema/           Zod schemas by domain
  server/queries/   Data fetching with mandatory ownerId
services/
  notifications/    Email creation, delivery, and templates
prisma/
  schema/           Split Prisma schema
  migrations/       Database migrations
docs/
  architecture.md   Layered architecture overview
```

## Architectural Rules

-   **Server Actions:** Only mutate data. Data reading must happen in `src/server/queries` with an explicit `ownerId`.
-   **Authorization:** Use `requireUser()` or `getActionUser()` from `src/lib/auth/requireUser.ts`. Do not call `auth()` directly in actions.
-   **Services:** `services/*` must not import `getCurrentUser`, `cookies`, `headers`, or `next/navigation`.
-   **Email:** All emails are sent through `sendEmail()` from `src/lib/email/sendEmail.ts`. Do not create `new Resend()` instances elsewhere.
-   **Environment Variables:** New constants go to `src/lib/constants.ts`. All new Zod schemas go to `src/schema/<domain>.ts`.

Learn more in `docs/architecture.md`.

## Cron Job

The `GET /api/cron/daily` endpoint is designed to be called by a scheduler (like Vercel Cron Jobs). It creates daily notifications and sends expiration emails to clients.

**Security:** This endpoint is protected and requires a Bearer token in the header:

```text
Authorization: Bearer <CRON_SECRET>
```

It operates independently of any user session.

## Deployment

This project is optimized for Vercel and PostgreSQL.

1.  Push your code to a GitHub repository.
2.  Import the project into Vercel.
3.  Add all environment variables from `.env.example` to your Vercel Project Settings.

The Vercel build process will automatically handle the following steps:

```bash
prisma generate && prisma migrate deploy && next build
```

## Security

For information on our security policy and how to report vulnerabilities, please see the [SECURITY.md](SECURITY.md) file.



## License
This project is licensed under the [MIT License](LICENSE).


## Contact

Created by [shipit-chill](https://github.com/shipit-chill) — feel free to reach out or open an issue if you have any questions or feedback.

# UastJi Content and Texts

This folder contains **all user-facing interface texts** as JSON configuration files.
Components must not contain hardcoded labels, headings, placeholders, or error
messages — they pull them from here.

This separation allows you to:

- Change texts without modifying components.
- Maintain a unified dictionary of terms (client, membership, visit).
- Reuse common strings (buttons, statuses, errors).
- Add a second locale later by simply replacing the JSON files.

---

## Structure

```
src/content/
├── README.md
├── common/           # Common strings used across the app
│   ├── actions.json
│   ├── brand.json
│   ├── errors.json
│   ├── footer.json
│   ├── navigation.json
│   ├── statuses.json
│   └── index.ts
├── landing/          # Public landing page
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
├── auth/             # Sign-in and registration
│   ├── aside.json
│   ├── login.json
│   ├── registration.json
│   └── index.ts
├── dashboard/        # Dashboard and its shell
│   ├── dashboard.json
│   ├── profile.json
│   ├── quick.json
│   ├── shell.json
│   └── index.ts
├── clients/          # Clients, profile, history, 404
│   ├── history.json
│   ├── list.json
│   ├── meta.json
│   ├── notFound.json
│   ├── profile.json
│   └── index.ts
└── notifications/    # Notifications and subscription
    ├── meta.json
    ├── notifications.json
    ├── subscribe.json
    └── index.ts
```



---

## How `index.ts` Files Work

`index.ts` is not a separate source of truth, but a **barrel file**. It imports
JSON files and merges them into a single object, preserving the data shape:

```ts
// src/content/common/index.ts
import brand from "./brand.json";
import navigation from "./navigation.json";

export const common = {
  ...brand,
  ...navigation,
};
```

This allows components to keep using dot notation like `common.brand.name` or
`common.nav.login`. The actual texts remain in the JSON files.

> **Note:** Each JSON file has one or more **top-level keys** (e.g., `{ "hero": { ... } }`).
> These are the keys that get merged in `index.ts`.

---

## Домены и файлы

### `common/`

Common strings used across multiple pages.

| File | Key | Description |
| :--- | :--- | :--- |
| `brand.json` | `brand` | Product name, tagline, and description for metadata. |
| `navigation.json` | `nav` | Navigation labels: Home, Dashboard, Clients, Notifications, Sign In, Sign Out. |
| `actions.json` | `actions` | Button and action texts: "Sign In", "Reset", "Write off session", etc. |
| `statuses.json` | `status`, `membershipStatus`, `unknown` | Sending statuses, membership statuses, and "unknown" placeholders. |
| `errors.json` | `notificationsToast`, `errors` | Error toast header/region and default error messages. |
| `footer.json` | `footer` | Copyright and footer signature. |

```tsx
import { common } from "@/content/common";

common.actions.start; // "Start for free"
common.membershipStatus.active; // "Active"
common.errors.default; // default error message
```

### `landing/`

The public landing page `/`. Split by sections for targeted edits.

| File | Key | Page Section |
| :--- | :--- | :--- |
| `meta.json` | `meta` | `title` and `description` for `<Metadata>`. |
| `navigation.json` | `nav` | Top menu items. |
| `hero.json` | `hero` | First screen: headline, description, buttons, benefits. |
| `preview.json` | `preview` | Product demo card in hero (clients, stats). |
| `marquee.json` | `marquee` | Feature row below hero. |
| `features.json` | `features` | "Features" block and cards. |
| `stats.json` | `stats` | Dark block with statistics and chart. |
| `steps.json` | `steps` | "How to start" block (3 steps). |
| `cta.json` | `cta` | Final call to action for registration. |
| `footer.json` | `footer` | Description and link columns in the landing footer. |

```tsx
import { landing } from "@/content/landing";

landing.hero.titleAccent; // "in one place"
landing.cta.secondary; // "Sign In"
```

### `auth/`

The `/login` and `/registration` pages and the shared sidebar.

| File | Key | Description |
| :--- | :--- | :--- |
| `login.json` | `login` | Page title, description, OAuth providers, link to registration. |
| `registration.json` | `registration` | Registration form texts and field labels (`fields`). |
| `aside.json` | `aside` | Quote, author, benefits, and mini-stats on the sidebar. |

```tsx
import { auth } from "@/content/auth";

auth.login.providers.github; // "Continue with GitHub"
auth.registration.fields.email.label; // "Email"
```

### `dashboard/`

The `/dashboard` page and its shell.

| File | Key | Description |
| :--- | :--- | :--- |
| `dashboard.json` | `meta`, `kicker`, `title`, `lead` | Dashboard page title and lead text. |
| `profile.json` | `profile` | Profile card labels (name, email, registration date). |
| `quick.json` | `quick` | "Quick Actions" block and its links. |
| `shell.json` | `sidebar`, `topbar` | Sidebar menu, search placeholders, menu button, user role. |

```tsx
import { dashboard as dashboardContent } from "@/content/dashboard";

dashboardContent.quick.clients; // "Clients"
dashboardContent.topbar.searchPlaceholder;
```

### `clients/`

Client list, client profile, history, and 404 page.

| File | Key | Description |
| :--- | :--- | :--- |
| `meta.json` | `meta` | `title` for list, profile, and history pages. |
| `list.json` | `list` | List view: create form, search, pagination, empty states. |
| `profile.json` | `profile` | Profile: memberships, visits, purchases, fields, and confirmations. |
| `history.json` | `history` | History: tabs, empty states, pagination. |
| `notFound.json` | `notFound` | "Client not found" screen and return buttons. |

```tsx
import { clients as clientsContent } from "@/content/clients";

clientsContent.list.create.submit; // "Create"
clientsContent.profile.sessions.writeOff; // "Write off session (x1)"
```

### `notifications/`

The `/dashboard/notifications` page.

| File | Key | Description |
| :--- | :--- | :--- |
| `meta.json` | `meta` | Page `title` and `description`. |
| `notifications.json` | `kicker`, `title`, `lead`, `historyTitle`, `emptyTitle`, `errorTitle`, `created`, `sent`, `recipient`, `membershipRemaining`, `membershipDeleted` | Headings, statuses, and history labels. |
| `subscribe.json` | `subscribe` | Email subscription block: states, buttons, "how it works". |

```tsx
import { notifications as notificationsContent } from "@/content/notifications";

notificationsContent.subscribe.unsubscribe;
notificationsContent.recipient; // "Recipient"
```

---
## Rules

1. **Don't hardcode texts in components.** Any user-visible string
   must live in `src/content`.
2. **Shared — in `common`.** If a string appears on two or more pages,
   put it in `common` rather than duplicating it.
3. **One domain — one folder.** A new section of the app gets its own
   folder and `index.ts`.
4. **Don't rename keys without necessity.** Components depend on them.
   When renaming, update both `index.ts` and the place of use.
5. **JSON must be valid.** After edits, run `npm run typecheck` —
   TypeScript will check the shape of the imported data.
6. **Texts without markup.** JSON must not contain JSX/HTML. If you need
   to highlight part of a phrase, store the parts as separate keys (example:
   `hero.titleLead` + `hero.titleAccent`).
7. **Declensions and formatting — in code.** Dates, numbers, and endings
   are formatted in components/utilities, not in the config.

---

## How to add a new page

1. Create a folder `src/content/<page>/`.
2. Lay out the texts by meaning: `meta.json`, `hero.json`, `faq.json`, etc.
   Each file contains one or more top-level keys.
3. Create `src/content/<page>/index.ts`:

   ```ts
   import meta from "./meta.json";
   import hero from "./hero.json";

   export const page = {
     ...meta,
     ...hero,
   };
   ```

4. Import it in the component:

   ```tsx
   import { page } from "@/content/page";
   ```

5. Run `npm run typecheck` and `npm run lint`.

---
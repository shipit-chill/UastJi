/** Shared numeric and string constants used across server and UI code. */

/** Number of clients shown on one page of the clients list. */
export const CLIENTS_PAGE_SIZE = 4;

/** Number of history records shown on one page. */
export const PAGE_SIZE = 4;

/** Number of memberships, sessions and purchases shown in the client card. */
export const TAKE_LIMIT = 3;

/** One day in milliseconds. */
export const DAY_MS = 24 * 60 * 60 * 1000;

/** Maximum number of delivery attempts for a notification. */
export const MAX_ATTEMPTS = 3;

/** Notification type stored in the database. */
export const NOTIFICATION_TYPE = "subscription_expiring";

/** Upper bound for the `page` search parameter. */
export const MAX_PAGE = 10_000;

import "server-only";

import { type CurrentUser, getCurrentUser } from "@/lib/getCurrentUser";

/** Thrown when a server action or query runs without an authenticated user. */
export class UnauthorizedError extends Error {
  constructor(message = "Unauthorized") {
    super(message);
    this.name = "UnauthorizedError";
  }
}

/**
 * Single entry point for authenticated server code.
 *
 * Returns the current user or throws `UnauthorizedError`. Server actions should
 * convert the error into a form state, while queries can let it bubble up and
 * be handled by the nearest error boundary.
 */
export async function requireUser(): Promise<CurrentUser> {
  const result = await getCurrentUser();

  if (!result.success) {
    throw new UnauthorizedError(result.error);
  }

  return result.data;
}

/** Convenience wrapper for server actions that return a form state on failure. */
export async function getActionUser(): Promise<CurrentUser | null> {
  try {
    return await requireUser();
  } catch {
    return null;
  }
}

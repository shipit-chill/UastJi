import "server-only";

import type { Session } from "next-auth";

import { auth } from "~/src/auth/auth";
import { unstable_rethrow } from "next/navigation";

export type CurrentUser = NonNullable<Session["user"]>;

export type CurrentUserResult =
  | { data: CurrentUser; success: true; error: null }
  | { data: null; success: false; error: string };

export const getCurrentUser = async (): Promise<CurrentUserResult> => {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return {
        data: null,
        success: false,
        error: "Необходимо войти в аккаунт.",
      };
    }

    return { data: session.user, success: true, error: null };
  } catch (error) {
    unstable_rethrow(error);
    return {
      data: null,
      success: false,
      error: "Неизвестная ошибка.",
    };
  }
};

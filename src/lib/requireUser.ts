"use server";

import { auth } from "~/src/auth/auth";

export const requireUser = async () => {
  try {
    const session = await auth();
    if (!session || !session.user || !session.user.id) {
      return {
        data: null,
        success: false,
        error: "Необходимо войти в аккаунт.",
      };
    }

    return { data: session?.user, success: true, error: null };
  } catch (error) {
    console.error(error);
    return {
      data: null,

      success: false,
      error: "Неизвестная ошибка.",
    };
  }
};

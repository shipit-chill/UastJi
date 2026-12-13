"use server";
import { revalidatePath } from "next/cache";

import z from "zod";

import { getActionUser } from "@/lib/auth/requireUser";

import prisma from "~/lib/prisma";

interface State {
  subscribe: boolean;
  success: boolean;
  error: null | string;
}
const initialState: State = {
  subscribe: false,
  success: true,
  error: null,
};

export const setEmailNotifications = async (
  subscribe: boolean,
): Promise<State> => {
  try {
    const user = await getActionUser();
    if (!user) {
      return {
        subscribe: false,
        success: false,
        error: "Вы не авторизованы.",
      };
    }
    const parsed = z.boolean().safeParse(subscribe);
    if (!parsed.success)
      return {
        ...initialState,
        success: false as const,
        error: "Неверный запрос.",
      };

    const subscribeStatus = await prisma.user.update({
      where: { id: user.id },
      data: { emailNotifications: subscribe },
      select: { emailNotifications: true },
    });

    revalidatePath("/dashboard/notifications");

    return {
      ...initialState,
      subscribe: subscribeStatus.emailNotifications,
    };
  } catch (error) {
    console.error(error);
    return {
      ...initialState,
      success: false,
      error: "Произошла ошибка. Попробуйте еще раз.",
    };
  }
};

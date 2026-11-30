"use server";
import { getCurrentUser } from "@/lib/getCurrentUser";
import z from "zod";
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
    const user = await getCurrentUser();
    if (!user.success) {
      return {
        subscribe: false,
        success: false,
        error: user.error,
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
      where: { id: user.data.id },
      data: { emailNotifications: subscribe },
      select: { emailNotifications: true },
    });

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

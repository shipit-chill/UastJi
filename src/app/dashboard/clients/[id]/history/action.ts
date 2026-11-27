"use server";

import { getCurrentUser } from "@/lib/getCurrentUser";
import { initialStateHistory, State } from "./types";
import prisma from "~/lib/prisma";

export const getHistory = async (clientId: string): Promise<State> => {
  if (!clientId) {
    return {
      ...initialStateHistory,
      success: false,
      error: "Неизвестный клиент.",
    };
  }

  const user = await getCurrentUser();
  if (!user.success) {
    return {
      ...initialStateHistory,
      success: false,
      error: "Для действия необходимо войти в аккаунт.",
    };
  }

  try {
    const result = await prisma.$transaction(async (tx) => {
      const client = await tx.client.findUnique({
        where: { ownerId: user.data.id, id: clientId },
      });

      if (!client) {
        return {
          ...initialStateHistory,
          success: false,
          data: null,
          error:
            "Этот клиент не принадлежит вам. Нельзя смотреть историю чужих абонементов.",
        };
      }

      const sessions = await tx.session.findMany({
        where: { clientId: client.id },
        orderBy: { createdAt: "desc" },
      });
      const purchases = await tx.purchase.findMany({
        where: { clientId: client.id },
        orderBy: { createdAt: "desc" },
      });

      return {
        ...initialStateHistory,
        success: true,
        error: null,
        data: { sessions, purchases },
      };
    });
    return result;
  } catch (error) {
    console.error(error);
    return {
      ...initialStateHistory,
      success: false,
      error: "Произошла непредвиденная ошибка на сервере. Попробуйте позже.",
    };
  }
};

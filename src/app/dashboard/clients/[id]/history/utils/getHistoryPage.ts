import { Purchase, Session } from "@prisma/client";

import { PAGE_SIZE } from "@/lib/constants";
import { getCurrentUser } from "@/lib/getCurrentUser";

import prisma from "~/lib/prisma";

export interface getHistoryPageParams {
  clientId: string | undefined;
  tab: "sessions" | "purchase" | undefined;
  page: number;
}
export interface getHistoryPageState {
  data: { total: number; items: Purchase[] | Session[] } | null;
  success: boolean;
  error: string | null;
}

export { PAGE_SIZE };

export const getHistoryPage = async ({
  clientId,
  page,
  tab,
}: getHistoryPageParams): Promise<getHistoryPageState> => {
  try {
    const user = await getCurrentUser();
    if (!user.success) return user;

    if (!clientId) {
      return {
        data: null,
        success: false,
        error: "Клиент не найден. Неверный запрос.",
      };
    }

    const client = await prisma.client.findUnique({
      where: {
        ownerId: user.data?.id,
        id: clientId,
      },
    });
    if (!client) {
      return {
        data: null,
        success: false,
        error: "Этот клиент не принадлежит вам.",
      };
    }

    const [total, items] = await prisma.$transaction([
      tab === "sessions"
        ? prisma.session.count({ where: { clientId } })
        : prisma.purchase.count({ where: { clientId } }),

      tab === "sessions"
        ? prisma.session.findMany({
            where: { clientId },
            orderBy: { createdAt: "desc" },
            skip: (page - 1) * PAGE_SIZE,
            take: PAGE_SIZE,
          })
        : prisma.purchase.findMany({
            where: { clientId },
            orderBy: { createdAt: "desc" },
            skip: (page - 1) * PAGE_SIZE,
            take: PAGE_SIZE,
          }),
    ]);
    return {
      data: { total, items },
      success: true,
      error: null,
    };
  } catch (error) {
    console.error(error);
    return {
      data: null,
      success: false,
      error: "Произошла непредвиденная ошибка на сервере, попробуйте позже.",
    };
  }
};

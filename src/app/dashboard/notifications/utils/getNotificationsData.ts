import { Prisma } from "@prisma/client";

import { getCurrentUser } from "@/lib/getCurrentUser";

import prisma from "~/lib/prisma";

export type NotificationWithRelations = Prisma.NotificationGetPayload<{
  include: {
    client: { select: { id: true; name: true } };
    membership: {
      select: { id: true; name: true; remainingSessions: true };
    };
    user: { select: { id: true; name: true } };
  };
}>;

interface State {
  data: null | NotificationWithRelations[];
  success: boolean;
  error: null | string;
  message: null | string;
}
const initialState: State = {
  data: null,
  success: true,
  error: null,
  message: null,
};

export const getNotificationsData = async (): Promise<State> => {
  try {
    const user = await getCurrentUser();
    if (!user.success) {
      return {
        data: null,
        success: false,
        error: user.error,
        message: null,
      };
    }
    const notification = await prisma.notification.findMany({
      where: { userId: user.data.id },
      include: {
        membership: {
          select: { id: true, name: true, remainingSessions: true },
        },
        client: { select: { id: true, name: true } },
        user: { select: { id: true, name: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    if (notification.length === 0) {
      return {
        ...initialState,
        success: true,
        message: "Отсутствуют уведомления",
      };
    }
    return {
      ...initialState,
      data: notification,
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

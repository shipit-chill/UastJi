import { getCurrentUser } from "@/lib/getCurrentUser";
import prisma from "~/lib/prisma";

import { Prisma } from "@prisma/client";

export type NotificationWithRelations = Prisma.NotificationGetPayload<{
  include: {
    client: true;
    membership: true;
    user: true;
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

export const getData = async (): Promise<State> => {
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
      include: { membership: true, client: true, user: true },
      orderBy: { createdAt: "desc" },
    });
    if (notification.length === 0) {
      return {
        ...initialState,
        success: true,
        message: "Отсутсвуют уведомления",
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

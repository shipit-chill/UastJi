import { getCurrentUser } from "@/lib/getCurrentUser";

import prisma from "~/lib/prisma";

const initialState = { success: true, error: null, subscribed: null };
const getSubscription = async () => {
  try {
    const user = await getCurrentUser();
    if (!user.success)
      return { success: false, error: user.error, subscribed: null };

    const row = await prisma.user.findUnique({
      where: { id: user.data.id },
      select: { emailNotifications: true },
    });
    return {
      success: true,
      subscribed: row?.emailNotifications ?? false,
      error: null,
    };
  } catch (error) {
    console.error(error);
    return {
      ...initialState,
      error: "Произошла неизвестная ошибка. Попробуйте попытку позже.",
      success: false,
    };
  }
};

export default getSubscription;

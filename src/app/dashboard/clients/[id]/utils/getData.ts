import "server-only";
import { getCurrentUser } from "@/lib/getCurrentUser";
import prisma from "~/lib/prisma";

export const TAKE_LIMIT = 3;

const getData = async (id: string | undefined) => {
  if (!id)
    return {
      data: null,
      success: false,
      error: "Произошла ошибка. Клиент не найден",
    };

  try {
    const user = await getCurrentUser();
    if (!user.success)
      return {
        data: null,
        success: false,
        error: null,
      };

    const client = await prisma.client.findFirst({
      where: { id, ownerId: user.data.id },
    });

    if (!client)
      return {
        data: null,
        success: false,
        error: "Запрещен вход.",
      };

    const [membership, session, sessionCount, purchase, purchaseCount] =
      await prisma.$transaction([
        prisma.membership.findMany({
          where: { clientId: id },
        }),
        prisma.session.findMany({
          where: { clientId: id },
          take: TAKE_LIMIT,
          orderBy: { createdAt: "desc" },
        }),
        prisma.session.count({
          where: { clientId: id },
        }),
        prisma.purchase.findMany({
          where: { clientId: id },
          take: TAKE_LIMIT,
          orderBy: { createdAt: "desc" },
        }),
        prisma.purchase.count({
          where: { clientId: id },
        }),
      ]);

    return {
      data: {
        client,
        membership,
        sessionData: { session, sessionCount },
        purchaseData: { purchase, purchaseCount },
      },
      success: true,
      error: null,
    };
  } catch (error) {
    console.error(error);
    return {
      data: null,
      success: false,
      error: "Произошла ошибка. Попробуйте еще раз.",
    };
  }
};

export default getData;

import "server-only";
import { getCurrentUser } from "@/lib/getCurrentUser";
import prisma from "~/lib/prisma";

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

    const [membership, session, purchase] = await prisma.$transaction([
      prisma.membership.findMany({
        where: { clientId: id },
        take: 3,
      }),
      prisma.session.findMany({
        where: { clientId: id },
        take: 3,
      }),
      prisma.purchase.findMany({
        where: { clientId: id },
        take: 3,  
      }),
    ]);

    return {
      data: { client, membership, session, purchase },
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

import { requireUser } from "@/lib/requireUser";
import prisma from "~/lib/prisma";

const getData = async (id: string | undefined) => {
  if (!id)
    return {
      data: null,
      success: false,
      error: "Произошла ошибка. Клиент не найден",
    };

  try {
    const { data } = await requireUser();

    const client = await prisma.client.findFirst({
      where: { id, ownerId: data?.id },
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
      }),
      prisma.session.findMany({
        where: { clientId: id },
      }),
      prisma.purchase.findMany({
        where: { clientId: id },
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

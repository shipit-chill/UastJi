import { requireUser } from "@/lib/requireUser";
import { notFound } from "next/navigation";
import prisma from "~/lib/prisma";

const getData = async (id: string) => {
  try {
    const { data, success } = await requireUser();

    const client = await prisma.client.findUnique({
      where: { id, ownerId: data?.id },
    });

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

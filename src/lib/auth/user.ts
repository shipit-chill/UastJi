import "server-only";

import prisma from "~/lib/prisma";

export async function getUserFromDb(email: string) {
  return await prisma.user.findFirst({
    where: {
      email,
    },
  });
}

export async function createOAuthUser({
  email,
  name,
}: {
  email: string;
  name: string;
}) {
  return await prisma.user.create({
    data: {
      email,
      name,
    },
  });
}

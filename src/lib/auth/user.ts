import "server-only";

import prisma from "~/lib/prisma";

import { normalizeEmail } from "../email/normalizeEmail";

export async function getUserFromDb(email: string) {
  return await prisma.user.findUnique({
    where: {
      email: normalizeEmail(email),
    },
  });
}

export async function getUserFromOauthData({
  provider,
  providerAccountId,
}: {
  providerAccountId: string;
  provider: string;
}) {
  return await prisma.user.findUnique({
    where: {
      providerAccountId_provider: { providerAccountId, provider },
    },
  });
}

export async function createOAuthUser({
  email,
  name,
  provider,
  providerAccountId,
}: {
  email: string;
  name: string;
  providerAccountId: string;
  provider: string;
}) {
  return await prisma.user.create({
    data: {
      email: normalizeEmail(email),
      name,
      providerAccountId,
      provider,
    },
  });
}

export async function linkOAuthAccount(
  userId: string,
  provider: string,
  providerAccountId: string,
) {
  return prisma.user.update({
    where: { id: userId },
    data: { provider, providerAccountId },
  });
}

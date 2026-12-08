import "server-only";

import { Prisma } from "@prisma/client";

import { TAKE_LIMIT } from "@/lib/constants";

import prisma from "~/lib/prisma";

export type ClientsPageQuery = {
  name?: string | null;
  phone?: string | null;
  page: number;
  pageSize: number;
};

const clientWithMemberships = {
  memberships: {
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
  },
} satisfies Prisma.ClientInclude;

export type ClientWithMemberships = Prisma.ClientGetPayload<{
  include: typeof clientWithMemberships;
}>;

/**
 * Reads one page of clients for the given owner.
 *
 * The owner id is a required argument on purpose: there is no way to call this
 * query without scoping it to a user.
 */
export async function getClientsPage(
  ownerId: string,
  query: ClientsPageQuery,
): Promise<{ total: number; items: ClientWithMemberships[] }> {
  const where: Prisma.ClientWhereInput = {
    ownerId,
    ...(query.name && {
      name: { contains: query.name, mode: "insensitive" },
    }),
    ...(query.phone && { phone: { contains: query.phone } }),
  };

  const [total, items] = await prisma.$transaction([
    prisma.client.count({ where }),
    prisma.client.findMany({
      where,
      include: clientWithMemberships,
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      skip: (query.page - 1) * query.pageSize,
      take: query.pageSize,
    }),
  ]);

  return { total, items };
}

/** Reads the client profile together with its latest activity. */
export async function getClientPageData(ownerId: string, clientId: string) {
  const client = await prisma.client.findFirst({
    where: { id: clientId, ownerId },
    include: clientWithMemberships,
  });

  if (!client) return null;

  const [session, sessionCount, purchase, purchaseCount] =
    await prisma.$transaction([
      prisma.session.findMany({
        where: { clientId },
        take: TAKE_LIMIT,
        orderBy: { createdAt: "desc" },
      }),
      prisma.session.count({ where: { clientId } }),
      prisma.purchase.findMany({
        where: { clientId },
        take: TAKE_LIMIT,
        orderBy: { createdAt: "desc" },
      }),
      prisma.purchase.count({ where: { clientId } }),
    ]);

  return {
    client,
    memberships: client.memberships,
    sessionData: { session, sessionCount },
    purchaseData: { purchase, purchaseCount },
  };
}

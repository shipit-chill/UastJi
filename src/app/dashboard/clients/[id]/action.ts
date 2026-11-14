"use server";
import { FormState } from "@/app/components/UniversalForm";
import { initialMembershipsState } from "./components/MembershipsSection";
import { requireUser } from "@/lib/requireUser";
import { initialCreateClientsState } from "../types";
import { createMembershipSchema } from "@/schema/zod";
import { flattenError } from "zod/v4/core";
import prisma from "~/lib/prisma";
import { revalidatePath } from "next/cache";

export const createMembership = async (
  clientId: string,
  prevState: FormState,
  form: FormData,
) => {
  const expiresAt = form.get("expiresAt") as string;
  const sessionsCount = Number(form.get("sessionsCount"));
  const { data, success } = await requireUser();
  if ((!success && !data) || !data?.id) {
    return {
      ...initialCreateClientsState,
      success: false,
      error: "Для действия необходимо войти в аккаунт.",
    };
  }
  const parsed = createMembershipSchema.safeParse({ expiresAt, sessionsCount });

  if (!parsed.success) {
    const { fieldErrors } = flattenError(parsed.error);
    return {
      ...initialCreateClientsState,
      success: false,
      fieldErrors,
      error: "Ошибка валидации данных формы.",
    };
  }
  try {
    const client = await prisma.client.findUnique({
      where: { ownerId: data.id, id: clientId },
    });

    if (!client) {
      return {
        ...initialCreateClientsState,
        success: false,
        error:
          "Этот клиент не принадлежит вам. Нельзя начислять абонементы не своим клиентам.",
      };
    }

    await prisma.$transaction(async (tx) => {
      const membership = await tx.membership.create({
        data: {
          clientId: client?.id,
          expiresAt: parsed.data.expiresAt,
          totalSessions: parsed.data.sessionsCount,
          remainingSessions: parsed.data.sessionsCount,
        },
      });

      await tx.purchase.create({
        data: { clientId: client.id, membershipId: membership.id },
      });
    });
    revalidatePath(`/dashboard/clients/${client.id}`);
  } catch (error) {
    console.error(error);
    return {
      ...initialCreateClientsState,
      success: false,
      error: "Произошла непредвиденная ошибка на сервере. Попробуйте позже.",
    };
  }
  return initialMembershipsState;
};

"use server";
import "server-only";

import { revalidatePath } from "next/cache";

import { flattenError } from "zod/v4/core";

import type { FormState } from "@/app/components/UniversalForm/types";
import { getActionUser } from "@/lib/auth/requireUser";
import { createMembershipSchema, createSessionSchema } from "@/schema";

import prisma from "~/lib/prisma";

import { initialCreateSession } from "../config";
import { initialMembershipsState } from "./state";

export const createMembership = async (
  clientId: string | undefined,
  prevState: FormState,
  form: FormData,
) => {
  if (!clientId) {
    return {
      ...initialMembershipsState,
      success: false,
      error: "Неизвестный клиент.",
    };
  }
  const expiresAt = form.get("expiresAt") as string;
  const sessionsCount = Number(form.get("sessionsCount"));
  const name = form.get("name") as string;
  const user = await getActionUser();
  if (!user) {
    return {
      ...initialMembershipsState,
      success: false,
      error: "Для действия необходимо войти в аккаунт.",
    };
  }
  const parsed = createMembershipSchema.safeParse({
    expiresAt,
    sessionsCount,
    name: name.length === 0 ? null : name,
  });

  if (!parsed.success) {
    const { fieldErrors } = flattenError(parsed.error);
    return {
      ...initialMembershipsState,
      success: false,
      fieldErrors,
      error: "Ошибка валидации данных формы.",
    };
  }
  try {
    const membeshipPurchaseCreate = await prisma.$transaction(async (tx) => {
      const client = await tx.client.findUnique({
        where: { ownerId: user.id, id: clientId },
      });

      if (!client) {
        return {
          ...initialMembershipsState,
          success: false,
          error:
            "Этот клиент не принадлежит вам. Нельзя начислять абонементы не своим клиентам.",
        };
      }

      const membership = await tx.membership.create({
        data: {
          clientId: client?.id,
          expiresAt: parsed.data.expiresAt,
          totalSessions: parsed.data.sessionsCount,
          remainingSessions: parsed.data.sessionsCount,
          name: parsed.data.name,
        },
      });

      await tx.purchase.create({
        data: { clientId: client.id, membershipId: membership.id },
      });

      return { ...initialMembershipsState, success: true };
    });

    if (!membeshipPurchaseCreate.success) {
      return membeshipPurchaseCreate;
    }
  } catch (error) {
    console.error(error);
    return {
      ...initialMembershipsState,
      success: false,
      error: "Произошла непредвиденная ошибка на сервере. Попробуйте позже.",
    };
  }
  revalidatePath(`/dashboard/clients/${clientId}`);
  revalidatePath("/dashboard/clients");
  return initialMembershipsState;
};

const parsedWithArr = (id: string, arr: string[]) => {
  const fieldErrorsArr: Record<string, string[] | undefined>[] = [];
  for (let i = 0; i < arr.length; i++) {
    const parsed = createSessionSchema.safeParse({
      clientId: id,
      membershipId: arr[i],
    });
    if (!parsed.success) {
      const { fieldErrors } = flattenError(parsed.error);
      fieldErrorsArr.push(fieldErrors);
    }
  }
  return fieldErrorsArr;
};

export interface FormStateWithErrorsArr extends Omit<FormState, "fieldErrors"> {
  fieldErrors: Record<string, string[] | undefined>[] | string[];
}
export const createSession = async (
  id: string | undefined,
  membershipId: string[] | undefined,
): Promise<FormStateWithErrorsArr | FormState> => {
  if (!id) {
    return {
      ...initialCreateSession,
      success: false,
      error: "Неизвестный клиент.",
    };
  }
  if (membershipId?.length === 0 || membershipId === undefined) {
    return {
      ...initialCreateSession,
      success: false,
      error: "Для действия необходимо выбрать абонемент.",
    };
  }

  const user = await getActionUser();
  if (!user) {
    return {
      ...initialCreateSession,
      success: false,
      error: "Для действия необходимо войти в аккаунт.",
    };
  }

  const fieldErrorsArr = parsedWithArr(id, membershipId);

  if (fieldErrorsArr.length !== 0) {
    return {
      ...initialCreateSession,
      success: false,
      fieldErrors: fieldErrorsArr,
      error: "Ошибка валидации данных.",
    };
  }

  try {
    const result = await prisma.$transaction(async (tx) => {
      const client = await tx.client.findUnique({
        where: { id, ownerId: user.id },
      });
      if (!client) {
        return {
          ...initialCreateSession,
          success: false,
          error:
            "Этот клиент не принадлежит вам. Нельзя начислять абонементы не своим клиентам.",
        };
      }

      const memberships = await tx.membership.findMany({
        where: {
          id: { in: membershipId },
          clientId: id,
        },
      });
      if (memberships.length != membershipId.length) {
        return {
          ...initialCreateSession,
          success: false,
          error: `Абонемент не принадлежит клиенту, существует или дублируется в выборе.`,
        };
      }

      const emptyMembershipIds = memberships
        .filter((item) => item.remainingSessions <= 0)
        .map((item) => item.id);

      const expiredMembershipIds = memberships
        .filter((item) => new Date(item.expiresAt) < new Date())
        .map((item) => item.id);

      if (emptyMembershipIds.length > 0) {
        return {
          ...initialCreateSession,
          success: false,
          fieldErrors: emptyMembershipIds,
          error: `Нельзя, чтобы количество оставшихся занятий у абонемента было меньше нуля.`,
        };
      }

      if (expiredMembershipIds.length > 0) {
        return {
          ...initialCreateSession,
          success: false,
          fieldErrors: expiredMembershipIds,
          error: `Нельзя списать занятие у истекшего абонемента.`,
        };
      }

      await tx.membership.updateMany({
        where: {
          id: { in: membershipId },
          clientId: id,
          remainingSessions: {
            gt: 0,
          },
        },
        data: {
          remainingSessions: { decrement: 1 },
        },
      });

      await tx.session.createMany({
        data: membershipId.map((mId) => ({
          membershipId: mId,
          clientId: id,
        })),
      });

      return {
        ...initialCreateSession,
        success: true,
      };
    });

    if (!result.success) return result;
  } catch (error) {
    console.error(error);
    return {
      ...initialCreateSession,
      success: false,
      error: "Произошла непредвиденная ошибка на сервере. Попробуйте позже.",
    };
  }
  revalidatePath(`/dashboard/clients/${id}`);
  revalidatePath("/dashboard/clients");
  return initialCreateSession;
};

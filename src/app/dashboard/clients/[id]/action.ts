"use server";
import { FormState } from "@/app/components/UniversalForm";
import { initialMembershipsState } from "./components/MembershipsSection";
import { requireUser } from "@/lib/requireUser";
import { createMembershipSchema, createSessionSchema } from "@/schema/zod";
import { flattenError } from "zod/v4/core";
import prisma from "~/lib/prisma";
import { revalidatePath } from "next/cache";
import { initialCreateSession } from "../config";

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
  const { data, success } = await requireUser();
  if ((!success && !data) || !data?.id) {
    return {
      ...initialMembershipsState,
      success: false,
      error: "Для действия необходимо войти в аккаунт.",
    };
  }
  const parsed = createMembershipSchema.safeParse({ expiresAt, sessionsCount });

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
    const client = await prisma.client.findUnique({
      where: { ownerId: data.id, id: clientId },
    });

    if (!client) {
      return {
        ...initialMembershipsState,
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
      ...initialMembershipsState,
      success: false,
      error: "Произошла непредвиденная ошибка на сервере. Попробуйте позже.",
    };
  }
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

  const { data, success } = await requireUser();
  if ((!success && !data) || !data?.id) {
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
    const client = await prisma.client.findUnique({
      where: { id, ownerId: data.id },
    });
    if (!client) {
      return {
        ...initialCreateSession,
        success: false,
        error:
          "Этот клиент не принадлежит вам. Нельзя начислять абонементы не своим клиентам.",
      };
    }

    const result = await prisma.$transaction(async (tx) => {
      const memberships = await tx.membership.findMany({
        where: {
          id: { in: membershipId },
          clientId: id,
        },
      });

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

      return {
        ...initialCreateSession,
        success: true,
      };
    });

    if (!result.success) return result;

    await prisma.membership.updateMany({
      where: {
        id: { in: membershipId },
      },
      data: {
        remainingSessions: { decrement: 1 },
      },
    });

    await prisma.$transaction(async (tx) => {
      await tx.session.createMany({
        data: membershipId.map((mId) => ({
          membershipId: mId,
          clientId: id,
        })),
      });
    });
  } catch (error) {
    console.error(error);
    return {
      ...initialCreateSession,
      success: false,
      error: "Произошла непредвиденная ошибка на сервере. Попробуйте позже.",
    };
  }
  revalidatePath(`/dashboard/clients/${id}`);
  return initialCreateSession;
};

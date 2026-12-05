"use server";

import "server-only";
import { createClientSchema } from "@/schema/zod";
import { CreateClientsState, initialCreateClientsState } from "./types";
import { flattenError } from "zod/v4/core";
import { getCurrentUser } from "@/lib/getCurrentUser";
import prisma from "~/lib/prisma";
import { revalidatePath } from "next/cache";
import { FormState } from "@/app/components/UniversalForm/UniversalForm";
import { Prisma } from "@prisma/client";

export const createClient = async (
  prevState: FormState,
  formuser: FormData,
): Promise<CreateClientsState> => {
  const name = formuser.get("name") as string;
  const phone = (formuser.get("phone") as string) || null;

  const user = await getCurrentUser();

  if (!user.success) {
    return {
      ...initialCreateClientsState,
      success: false,
      error: "Для действия необходимо войти в аккаунт.",
    };
  }

  const parsed = createClientSchema.safeParse({
    name,
    phone: phone === null || phone.length === 0 ? undefined : phone,
  });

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
    await prisma.client.create({
      data: {
        name,
        phone: parsed.data.phone,
        ownerId: user.data.id,
      },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      const fieldErrors = {
        name: [],
        phone: ["Клиент с таким номером телефона уже существует."],
      };
      return {
        ...initialCreateClientsState,
        success: false,
        fieldErrors,
        error: "Произошла ошибка. Попробуйте еще раз.",
      };
    }
    console.error(error);

    return {
      ...initialCreateClientsState,
      success: false,
      error: "Произошла непредвиденная ошибка на сервере. Попробуйте позже.",
    };
  }
  revalidatePath("/dashboard/clients");
  return initialCreateClientsState;
};

export const getMemberships = async (clientId: string) => {
  try {
    const memberships = await prisma.membership.findMany({
      where: {
        clientId,
      },
    });
    if (memberships.length === 0) {
      return "Абонементов пока нет.";
    }

    return memberships;
  } catch (error) {
    console.error(error);
    return "Ошибка загрузки статуса абонементов.";
  }
};

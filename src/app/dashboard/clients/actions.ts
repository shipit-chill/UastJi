"use server";

import "server-only";

import { revalidatePath } from "next/cache";

import { Prisma } from "@prisma/client";
import { flattenError } from "zod/v4/core";

import type { FormState } from "@/app/components/UniversalForm/types";
import { getActionUser } from "@/lib/auth/requireUser";
import { createClientSchema } from "@/schema";

import prisma from "~/lib/prisma";

import { CreateClientsState, initialCreateClientsState } from "./types";

export const createClient = async (
  prevState: FormState,
  formuser: FormData,
): Promise<CreateClientsState> => {
  const name = formuser.get("name") as string;
  const phone = (formuser.get("phone") as string) || null;

  const user = await getActionUser();

  if (!user) {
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
        name: parsed.data.name,
        phone: parsed.data.phone,
        ownerId: user.id,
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

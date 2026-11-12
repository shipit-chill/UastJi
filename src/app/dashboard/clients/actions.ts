"use server";

import { createClientSchema } from "@/schema/zod";
import { CreateClientsState, initialCreateClientsState } from "./types";
import { flattenError } from "zod/v4/core";
import { requireUser } from "@/lib/requireUser";
import prisma from "~/lib/prisma";
import { revalidatePath } from "next/cache";

export const createClient = async (
  prevState: CreateClientsState,
  formuser: FormData,
) => {
  const name = formuser.get("name") as string;
  const phone = (formuser.get("phone") as string) || null;

  const { data: user, success } = await requireUser();

  if ((!success && !user) || !user?.id) {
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
        phone: phone === null || phone.length === 0 ? undefined : phone,
        ownerId: user?.id,
      },
    });
  } catch (error) {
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

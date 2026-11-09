"use server";

import { signInSchema } from "@/schema/zod";
import { initialRegistrationState, RegistrationState } from "./types";
import { flattenError } from "zod/v4/core";
import prisma from "~/lib/prisma";
import { saltAndHashPassword } from "../utils/password";

export const registrationAccount = async function (
  prevState: RegistrationState,
  formData: FormData,
): Promise<RegistrationState> {
  const password = formData.get("password") as string;
  const email = formData.get("email") as string;

  const parsed = signInSchema.safeParse({
    email,
    password,
  });
  if (!parsed.success) {
    const { fieldErrors } = flattenError(parsed.error);
    return {
      ...initialRegistrationState,
      success: false,
      fieldErrors,
    };
  }

  try {
    const existingUser = await prisma.user.findFirst({
      where: { email },
    });
    if (existingUser)
      return {
        ...initialRegistrationState,
        error: "Пользователь с таким email уже существует.",
        success: false,
      };
    const saltPassword = await saltAndHashPassword(parsed.data.password);
    const { email: parsedEmail } = parsed.data;

    await prisma.user.create({
      data: { email: parsedEmail, password: saltPassword },
    });
  } catch (error) {
    return {
      ...initialRegistrationState,
      error: "Неизвестная ошибка.",
      success: false,
    };
  }

  // redirect("/login");

  return initialRegistrationState;
};

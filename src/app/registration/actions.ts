"use server";

import { registrationSchema } from "@/schema/zod";
import { initialRegistrationState, RegistrationState } from "./types";
import { flattenError } from "zod/v4/core";
import prisma from "~/lib/prisma";
import { saltAndHashPassword } from "../utils/password";
import { redirect } from "next/navigation";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";

function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === "P2002"
  );
}
export const registrationAccount = async function (
  prevState: RegistrationState,
  formData: FormData,
): Promise<RegistrationState> {
  const password = formData.get("password") as string;
  const email = formData.get("email") as string;
  const name = formData.get("name") as string;

  const parsed = registrationSchema.safeParse({
    name,
    email,
    password,
  });
  if (!parsed.success) {
    const { fieldErrors } = flattenError(parsed.error);
    return {
      ...initialRegistrationState,
      success: false,
      fieldErrors,
      error: "Ошибка валидации данных формы.",
    };
  }

  try {
    const saltPassword = await saltAndHashPassword(parsed.data.password);
    const { email: parsedEmail, name: parsedName } = parsed.data;

    await prisma.user.create({
      data: {
        name: parsedName,
        email: parsedEmail,
        password: saltPassword,
      },
    });
  } catch (error) {
    if (isUniqueViolation(error)) {
      return {
        ...initialRegistrationState,
        error: "Пользователь с таким email уже существует",
        success: false,
      };
    }

    return {
      ...initialRegistrationState,
      error: "Неизвестная ошибка.",
      success: false,
    };
  }
  redirect("/login");

  return initialRegistrationState;
};

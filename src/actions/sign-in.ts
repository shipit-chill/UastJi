"use server";
import { signIn } from "@/auth/auth";
import { AuthError } from "next-auth";
import prisma from "~/lib/prisma";

export async function signInWithCredentials(email: string, password: string) {
  try {
    const existingUser = await prisma.user.findFirst({
      where: { email },
    });

    if (!existingUser) return { success: false, error: "Нет пользователя." };

    await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    return { success: true };
  } catch (error: any) {
    if (error instanceof AuthError) {
      if (error.type === "CredentialsSignin") {
        return { success: false, error: "Неверный email или пароль" };
      }

      return {
        success: false,
        error: "Не удалось выполнить вход. Попробуйте позже",
      };
    }
    throw error;
  }
}

"use server";
import "server-only";

import { AuthError } from "next-auth";

import { signIn } from "@/auth/auth";

export async function signInWithCredentials(email: string, password: string) {
  try {
    await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    return { success: true };
  } catch (error) {
    console.error(error);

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

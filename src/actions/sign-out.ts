"use server";
import "server-only";

import { AuthError } from "next-auth";

import { signOut } from "@/auth/auth";

export async function signOutFunc() {
  try {
    await signOut({ redirectTo: "/login" });

    return { success: true };
  } catch (error) {
    if (error instanceof AuthError) {
      return { success: false, error: "Неизвестная ошибка." };
    }

    throw error;
  }
}

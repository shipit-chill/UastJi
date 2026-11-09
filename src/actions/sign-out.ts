"use server";
import { AuthError } from "next-auth";
import { signOut } from "next-auth/react";

export async function signOutFunc() {
  try {
    await signOut();

    return { success: true };
  } catch (error) {
    if (error instanceof AuthError) {
      return { success: false, error: "Неизвестная ошибка." };
    }

    throw error;
  }
}

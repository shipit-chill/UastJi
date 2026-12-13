"use server";

import "server-only";

import { redirect } from "next/navigation";

import { flattenError } from "zod/v4/core";

import { signInWithCredentials } from "@/actions/sign-in";
import { FormState } from "@/app/components/UniversalForm/types";
import { signIn } from "@/auth/auth";
import { signInSchema } from "@/schema";

import { initialLoginState } from "./state";

export const loginIntoAccount = async function (
  prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const parsed = signInSchema.safeParse({ email, password });

  if (!parsed.success) {
    const { fieldErrors } = flattenError(parsed.error);
    return {
      ...initialLoginState,
      success: false,
      fieldErrors,
      error: "Ошибка валидации данных формы.",
    };
  }

  try {
    const result = await signInWithCredentials(
      parsed.data.email,
      parsed.data.password,
    );

    if (result && !result?.success) {
      return {
        ...initialLoginState,
        success: false,
        error: result?.error || "Неверный логин или пароль",
      };
    }
  } catch (error) {
    console.error(error);
    return {
      ...initialLoginState,
      success: false,
      error: "Произошла непредвиденная ошибка на сервере. Попробуйте позже.",
    };
  }
  redirect("/dashboard");
};

export async function loginWithGithub() {
  await signIn("github", { redirectTo: "/dashboard" });
}
export async function loginWithGoogle() {
  await signIn("google", { redirectTo: "/dashboard" });
}

"use server";

import { signInWithCredentials } from "@/actions/sign-in";
import { signInSchema } from "@/schema/zod";
import { initialLoginState, LoginState } from "./types";
import { flattenError } from "zod/v4/core";
import { redirect } from "next/navigation";

export const loginIntoAccount = async function (
  prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const parsed = signInSchema.safeParse({ email, password });

  if (!parsed.success) {
    const { fieldErrors } = flattenError(parsed.error);
    return {
      ...initialLoginState,
      success: false,
      fieldErrors,
      error:"Ошибка валидации данных формы."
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

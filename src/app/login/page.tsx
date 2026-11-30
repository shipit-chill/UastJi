import Link from "next/link";
import type { Metadata } from "next";
import UniversalForm, { FormState } from "@/app/components/UniversalForm";
import { loginIntoAccount } from "./actions";
import { loginFields } from "./fields";

export const metadata: Metadata = {
  title: "Вход",
};
export const initialLoginState: FormState = {
  success: true,
  error: null,
  fieldErrors: {},
};

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white"
          >
            U
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900">UastJi</p>
            <p className="text-xs text-slate-500">CRM для тренеров и студий</p>
          </div>
        </div>

        <header className="mt-6 space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Вход
          </h1>
          <p className="text-sm text-slate-500">Войдите в свой аккаунт</p>
        </header>

        <UniversalForm
          action={loginIntoAccount}
          initialState={initialLoginState}
          fields={loginFields}
          submitLabel="Войти"
          pendingLabel="Вход…"
          className="mt-6 space-y-4"
        />

        <p className="mt-6 text-center text-sm text-slate-500">
          Нет аккаунта?{" "}
          <Link
            href="/registration"
            className="font-medium text-blue-600 hover:text-blue-700 hover:underline"
          >
            Зарегистрироваться
          </Link>
        </p>
      </section>
    </main>
  );
}

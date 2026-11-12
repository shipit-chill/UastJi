import Link from "next/link";
import { Suspense } from "react";
import LoginForm from "./LoginForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Вход",
};
export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Вход
          </h1>
          <p className="text-sm text-slate-500">Войдите в свой аккаунт</p>
        </header>

        <Suspense fallback={<div>Загрузка формы...</div>}>
          <LoginForm />
        </Suspense>

        <p className="mt-6 text-center text-sm text-slate-500">
          Нет аккаунта?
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

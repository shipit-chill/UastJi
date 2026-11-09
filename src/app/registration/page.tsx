import type { Metadata } from "next";
import Link from "next/link";
import RegistrationForm from "./RegistrationForm";

export const metadata: Metadata = {
  title: "Регистрация",
};

export default function RegistrationPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Регистрация
          </h1>
          <p className="text-sm text-slate-500">Создайте новый аккаунт</p>
        </header>

        <RegistrationForm />

        <p className="mt-6 text-center text-sm text-slate-500">
          Уже есть аккаунт?{" "}
          <Link
            href="/login"
            className="font-medium text-blue-600 hover:text-blue-700 hover:underline"
          >
            Войти
          </Link>
        </p>
      </section>
    </main>
  );
}

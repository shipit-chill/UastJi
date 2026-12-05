import type { Metadata } from "next";
import Link from "next/link";
import UniversalForm, {
  FormState,
} from "@/app/components/UniversalForm/UniversalForm";
import { registrationFields } from "./fields";
import { registrationAccount } from "./actions";

export const metadata: Metadata = {
  title: "Регистрация",
};
export const initialRegistrationState: FormState = {
  success: true,
  error: null,
  fieldErrors: {},
};

export default function RegistrationPage() {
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
            Регистрация
          </h1>
          <p className="text-sm text-slate-500">Создайте новый аккаунт</p>
        </header>

        <UniversalForm
          action={registrationAccount}
          initialState={initialRegistrationState}
          fields={registrationFields}
          submitLabel="Зарегистрироваться"
          pendingLabel="Регистрация…"
          className="mt-6 space-y-4"
        />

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

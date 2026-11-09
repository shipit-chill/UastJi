"use client";

import { useActionState } from "react";
import { registrationAccount } from "./actions";
import ErrorNotification from "../components/Error";
import { initialRegistrationState } from "./types";

const RegistrationForm = () => {
  const [state, formAction, isPending] = useActionState(
    registrationAccount,
    initialRegistrationState,
  );
  return (
    <form className="mt-6 space-y-4" action={formAction}>
      <div className="space-y-1.5">
        <label
          htmlFor="email"
          className="block text-sm font-medium text-slate-700"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
        {state.fieldErrors.email && (
          <div id="password-error" className="text-sm text-red-600">
            {state.fieldErrors.email.map((text, i) => {
              return (
                <p key={`#id-${i}-${text.length}-${text.length - i}`}>{text}</p>
              );
            })}
          </div>
        )}
      </div>

      {/* <div className="space-y-1.5">
        <label
          htmlFor="name"
          className="block text-sm font-medium text-slate-700"
        >
          Имя
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          placeholder="Ваше имя"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
        {state.fieldErrors.name && (
          <span id="password-error" className="text-sm text-red-600">
            {state.fieldErrors.name.map((text, i) => {
              return (
                <p key={`#id-${i}-${text.length}-${text.length - i}`}>{text}</p>
              );
            })}
          </span>
        )}
      </div> */}

      <div className="space-y-1.5">
        <label
          htmlFor="password"
          className="block text-sm font-medium text-slate-700"
        >
          Пароль
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
          placeholder="••••••••"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
        {state.fieldErrors.password && (
          <div id="password-error" className="text-sm text-red-600">
            {state.fieldErrors.password.map((text, i) => {
              return (
                <p key={`#id-${i}-${text.length}-${text.length - i}`}>{text}</p>
              );
            })}
          </div>
        )}
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
      >
        Зарегистрироваться
      </button>

      {!state.success && <ErrorNotification message={state.error ?? null} />}
    </form>
  );
};

export default RegistrationForm;

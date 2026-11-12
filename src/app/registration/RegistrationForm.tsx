"use client";

import { useEffect, useActionState } from "react";
import { registrationAccount } from "./actions";
import Button from "../components/Button";
import { useErrorNotifications } from "../components/NotificationProvider";
import { initialRegistrationState } from "./types";

const RegistrationForm = () => {
  const [state, formAction, isPending] = useActionState(
    registrationAccount,
    initialRegistrationState,
  );
  const { showError } = useErrorNotifications();

  useEffect(() => {
    if (!state.success) {
      showError(state.error);
    }
  }, [state, showError]);
  return (
    <form className="mt-6 space-y-4" action={formAction} noValidate>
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
          placeholder="you@example.com"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
        {state.fieldErrors.email && (
          <div id="email-error" className="text-sm text-red-600">
            {state.fieldErrors.email.map((text, i) => {
              return (
                <p key={`#id-${i}-${text.length}-${text.length - i}`}>{text}</p>
              );
            })}
          </div>
        )}
      </div>

      <div className="space-y-1.5">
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
          placeholder="Ваше имя"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
        {state.fieldErrors.name && (
          <div id="name-error" className="text-sm text-red-600">
            {state.fieldErrors.name.map((text, i) => {
              return (
                <p key={`#name-${i}-${text.length}-${text.length - i}`}>
                  {text}
                </p>
              );
            })}
          </div>
        )}
      </div>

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

      <Button type="submit" fullWidth loading={isPending}>
        Зарегистрироваться
      </Button>
    </form>
  );
};

export default RegistrationForm;

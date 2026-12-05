"use client";

import { useState, useTransition } from "react";
import Button from "../components/Button";
import { loginWithGithub, loginWithGoogle } from "./actions";

type Provider = "github" | "google";

const providers = {
  github: {
    label: "Продолжить через GitHub",
    icon: (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.36 9.36 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.03 10.03 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
      </svg>
    ),
  },
  google: {
    label: "Продолжить через Google",
    icon: (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          fill="#4285F4"
          d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.57 5.57 0 0 1-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24Z"
        />
        <path
          fill="#FBBC05"
          d="M5.27 14.29A7.2 7.2 0 0 1 4.89 12c0-.8.14-1.57.38-2.29V6.62H1.29A11.99 11.99 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.98-3.09Z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z"
        />
      </svg>
    ),
  },
} as const;

export default function LoginPage() {
  const [pending, startTransition] = useTransition();
  const [provider, setProvider] = useState<Provider | null>(null);

  const handleLogin = (nextProvider: Provider) => {
    setProvider(nextProvider);
    startTransition(() =>
      nextProvider === "github" ? loginWithGithub() : loginWithGoogle(),
    );
  };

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

        <header className="mt-8 space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Вход
          </h1>
          <p className="text-sm text-slate-500">
            Войдите в аккаунт, чтобы продолжить работу с клиентами.
          </p>
        </header>

        <div className="mt-6 space-y-3">
          {(["github", "google"] as Provider[]).map((key) => (
            <Button
              key={key}
              type="button"
              variant="secondary"
              size="lg"
              fullWidth
              leftIcon={providers[key].icon}
              loading={pending && provider === key}
              disabled={pending}
              onClick={() => handleLogin(key)}
            >
              {providers[key].label}
            </Button>
          ))}
        </div>

        <div className="mt-6 border-t border-slate-100 pt-4 text-center">
          <p className="text-xs leading-relaxed text-slate-400">
            Используя UastJi, вы соглашаетесь с правилами сервиса.
          </p>
        </div>
      </section>
    </main>
  );
}

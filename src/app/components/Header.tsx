import Link from "next/link";
import { Suspense } from "react";
import { requireUser } from "@/lib/requireUser";
import SignOutButton from "./SignOutButton";

const linkClass =
  "rounded-lg px-3 py-1.5 font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40";

const primaryLinkClass =
  "rounded-lg bg-blue-600 px-3 py-1.5 font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg font-semibold tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white"
          >
            U
          </span>
          <span className="text-lg">
            Uast<span className="text-blue-600">Ji</span>
          </span>
        </Link>

        <nav
          aria-label="Основная навигация"
          className="flex flex-wrap items-center gap-1 text-sm"
        >
          <Link href="/" className={linkClass}>
            Главная
          </Link>
          <Suspense fallback={<NavFallback />}>
            <SessionLinks />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}

async function SessionLinks() {
  const { success: user } = await requireUser();

  if (!user) {
    return (
      <>
        <Divider />
        <Link href="/login" className={linkClass}>
          Вход
        </Link>
        <Link href="/registration" className={primaryLinkClass}>
          Регистрация
        </Link>
      </>
    );
  }

  return (
    <>
      <Link href="/dashboard" className={linkClass}>
        Дашборд
      </Link>
      <Link href="/dashboard/clients" className={linkClass}>
        Клиенты
      </Link>
      <Divider />
      <SignOutButton />
    </>
  );
}

function Divider() {
  return (
    <span
      aria-hidden="true"
      className="mx-1 hidden h-5 w-px bg-slate-200 sm:block"
    />
  );
}

function NavFallback() {
  return (
    <span aria-hidden="true" className="flex items-center gap-1">
      <span className="h-7 w-16 animate-pulse rounded-lg bg-slate-100" />
      <span className="h-7 w-20 animate-pulse rounded-lg bg-slate-100" />
    </span>
  );
}

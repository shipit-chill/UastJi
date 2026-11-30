import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "CRM для тренеров и студий",
  description:
    "Клиенты, абонементы и списания занятий в одном месте. UastJi присылает email, когда абонемент заканчивается.",
};

const features = [
  {
    title: "Клиенты",
    description:
      "Карточки клиентов, контакты и быстрый доступ к истории посещений и покупок.",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: "Абонементы",
    description:
      "Общее количество занятий, остаток и дата окончания — всё видно сразу.",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <path d="M13 5v2" />
        <path d="M13 11v2" />
        <path d="M13 17v2" />
      </svg>
    ),
  },
  {
    title: "Списание занятий",
    description:
      "Отмечайте визит клиента в один клик. Остаток уменьшается автоматически, история сохраняется.",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4" />
        <path d="M8 2v4" />
        <path d="M3 10h18" />
        <path d="m9 16 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Email-напоминания",
    description:
      "Приходит письмо, когда у клиента заканчивается абонемент — не нужно проверять вручную.",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
];

const clients = [
  {
    initials: "АС",
    name: "Анна Смирнова",
    info: "Осталось 8 из 12",
    status: "Активен",
    statusClass: "bg-emerald-50 text-emerald-700",
  },
  {
    initials: "ИП",
    name: "Игорь Петров",
    info: "Осталось 2 из 8",
    status: "Заканчивается",
    statusClass: "bg-amber-50 text-amber-700",
  },
  {
    initials: "МО",
    name: "Мария Орлова",
    info: "Срок истёк",
    status: "Истёк",
    statusClass: "bg-slate-100 text-slate-600",
  },
];

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <section className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
            CRM для тренеров и студий
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Клиенты и абонементы —{" "}
            <span className="text-blue-600">в одном месте</span>
          </h1>

          <p className="mt-4 max-w-xl text-lg text-slate-600">
            UastJi помогает вести учёт без Excel и блокнота: остаток занятий,
            срок действия абонемента, история списаний и email-напоминания,
            когда пора продлить.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/registration"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
            >
              Начать бесплатно
            </Link>
            <Link
              href="/login"
              className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
            >
              Войти
            </Link>
          </div>

          <p className="mt-4 text-sm text-slate-500">
            Работает в браузере. Без установки и лишних настроек.
          </p>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-blue-100 to-slate-100 p-4 sm:p-6">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Клиенты
                </p>
                <p className="text-xs text-slate-500">
                  Сегодня · 4 активных
                </p>
              </div>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                Онлайн
              </span>
            </div>

            <ul className="mt-4 space-y-2.5">
              {clients.map((client) => (
                <li
                  key={client.name}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 px-3 py-2.5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-600">
                      {client.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900">
                        {client.name}
                      </p>
                      <p className="text-xs text-slate-500">{client.info}</p>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${client.statusClass}`}
                  >
                    {client.status}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm">
              <span className="text-slate-600">Списано сегодня</span>
              <span className="font-semibold text-slate-900">
                3 занятия
              </span>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="features-heading" className="mt-16 sm:mt-20">
        <h2
          id="features-heading"
          className="text-2xl font-semibold tracking-tight text-slate-900"
        >
          Что умеет UastJi
        </h2>
        <p className="mt-2 max-w-2xl text-slate-600">
          Только то, что нужно для ежедневной работы тренера — без сложных
          настроек и лишних разделов.
        </p>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {features.map((feature) => (
            <li
              key={feature.title}
              className="rounded-xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-sm"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                {feature.icon}
              </span>
              <h3 className="mt-3 font-semibold text-slate-900">
                {feature.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {feature.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 rounded-2xl border border-blue-200 bg-blue-50 p-6 sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">
              Уже есть аккаунт?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Откройте дашборд или перейдите к списку клиентов.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/dashboard"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
            >
              Открыть дашборд
            </Link>
            <Link
              href="/dashboard/clients"
              className="rounded-lg border border-blue-300 bg-white px-4 py-2 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
            >
              Клиенты
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

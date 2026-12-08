import { getCurrentUser } from "@/lib/getCurrentUser";

const DashboardUserData = async () => {
  const user = await getCurrentUser();
  if (!user.success) return null;

  const formattedDate = user.data.createdAt
    ? new Date(user.data.createdAt).toLocaleDateString("ru-RU", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Неизвестно";

  return (
    <section className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-4">
        <span
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600"
        >
          <svg
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
          </svg>
        </span>
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Профиль</h2>
          <p className="text-sm text-slate-500">Данные вашего аккаунта</p>
        </div>
      </div>

      <dl className="mt-6 divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-100">
        <div className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <dt className="text-sm text-slate-500">Имя</dt>
          <dd className="text-sm font-medium break-words text-slate-900">
            {user.data.name || "—"}
          </dd>
        </div>
        <div className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <dt className="text-sm text-slate-500">Email</dt>
          <dd className="text-sm font-medium break-all text-slate-900">
            {user.data.email || "—"}
          </dd>
        </div>
        <div className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <dt className="text-sm text-slate-500">Дата регистрации</dt>
          <dd className="text-sm font-medium text-slate-900">
            {formattedDate}
          </dd>
        </div>
      </dl>
    </section>
  );
};

export default DashboardUserData;

import { Icon } from "@/app/components/ui/Icon";
import { dashboard as dashboardContent } from "@/content/dashboard";
import { getCurrentUser } from "@/lib/getCurrentUser";

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return (parts.map((part) => part.charAt(0)).join("") || "U").toUpperCase();
}

const DashboardUserData = async () => {
  const user = await getCurrentUser();
  if (!user.success) return null;

  const name = user.data.name || dashboardContent.profile.empty;
  const email = user.data.email || dashboardContent.profile.empty;

  const formattedDate = user.data.createdAt
    ? new Date(user.data.createdAt).toLocaleDateString("ru-RU", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : dashboardContent.profile.empty;

  return (
    <section className="u-card overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-[var(--u-color-line-soft)] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex min-w-0 items-center gap-4">
          <span className="u-avatar u-avatar--brand u-avatar--lg">
            {initialsOf(name)}
          </span>
          <div className="min-w-0">
            <p className="u-eyebrow">{dashboardContent.profile.title}</p>
            <h2 className="mt-1 truncate font-[family-name:var(--u-font-display)] text-xl font-bold tracking-tight">
              {name}
            </h2>
            <p className="mt-0.5 truncate text-[0.8rem] text-[var(--u-color-subtle)]">
              {dashboardContent.profile.subtitle}
            </p>
          </div>
        </div>

        <span className="u-chip u-chip--brand self-start sm:self-auto">
          <Icon name="shield" size={13} />
          {dashboardContent.sidebar.role}
        </span>
      </div>

      <dl className="divide-y divide-[var(--u-color-line-soft)]">
        <div className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6">
          <dt className="text-[0.78rem] text-[var(--u-color-subtle)]">
            {dashboardContent.profile.name}
          </dt>
          <dd className="text-[0.82rem] font-medium break-words">{name}</dd>
        </div>
        <div className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6">
          <dt className="text-[0.78rem] text-[var(--u-color-subtle)]">
            {dashboardContent.profile.email}
          </dt>
          <dd className="text-[0.82rem] font-medium break-all">{email}</dd>
        </div>
        <div className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6">
          <dt className="text-[0.78rem] text-[var(--u-color-subtle)]">
            {dashboardContent.profile.createdAt}
          </dt>
          <dd className="text-[0.82rem] font-medium">{formattedDate}</dd>
        </div>
      </dl>
    </section>
  );
};

export default DashboardUserData;

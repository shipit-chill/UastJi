import { dashboard as dashboardContent } from "@/content/dashboard";
import { getCurrentUser } from "@/lib/getCurrentUser";

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  const initials = parts.map((part) => part.charAt(0)).join("");
  return (initials || "U").toUpperCase();
}

export default async function SidebarUser() {
  const user = await getCurrentUser();
  const name = user.success
    ? user.data.name || dashboardContent.sidebar.account
    : dashboardContent.sidebar.account;
  const email = user.success
    ? user.data.email || dashboardContent.sidebar.role
    : dashboardContent.sidebar.role;

  return (
    <div className="app-sidebar__user">
      <span className="u-avatar u-avatar--brand">{initialsOf(name)}</span>
      <div className="min-w-0">
        <p className="app-sidebar__user-name">{name}</p>
        <p className="app-sidebar__user-role">{email}</p>
      </div>
    </div>
  );
}

import { Suspense } from "react";

import DashboardShell from "./components/dashboard/DashboardShell";
import SidebarUser from "./components/SidebarUser";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell
      userSlot={
        <Suspense fallback={<SidebarUserSkeleton />}>
          <SidebarUser />
        </Suspense>
      }
    >
      {children}
    </DashboardShell>
  );
}

function SidebarUserSkeleton() {
  return (
    <div className="app-sidebar__user" aria-hidden="true">
      <span className="u-avatar u-avatar--brand animate-pulse bg-[var(--u-color-canvas-2)] text-transparent">
        U
      </span>
      <div className="w-full space-y-2">
        <span className="block h-3 w-24 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
        <span className="block h-2.5 w-16 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
      </div>
    </div>
  );
}

import { Suspense } from "react";

import ClientProfileData from "./ClientProfileData";

export const UserCard = ({ id }: { id: string }) => {
  return (
    <Suspense fallback={<UserCardSkeleton />}>
      <ClientProfileData id={id} />
    </Suspense>
  );
};

function UserCardSkeleton() {
  return (
    <div className="space-y-4">
      <div className="u-card u-card--pad">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 animate-pulse rounded-[var(--u-radius-xl)] bg-[var(--u-color-canvas-2)]" />
          <div className="space-y-2">
            <div className="h-3 w-24 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
            <div className="h-6 w-48 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
            <div className="h-3 w-32 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
          </div>
        </div>
      </div>

      <div className="u-card u-card--pad">
        <div className="h-5 w-32 animate-pulse rounded bg-[var(--u-color-canvas-2)]" />
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="h-40 animate-pulse rounded-xl bg-[var(--u-color-canvas-2)]" />
          <div className="h-40 animate-pulse rounded-xl bg-[var(--u-color-canvas-2)]" />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="h-48 animate-pulse rounded-[var(--u-radius-2xl)] bg-[var(--u-color-canvas-2)]" />
        <div className="h-48 animate-pulse rounded-[var(--u-radius-2xl)] bg-[var(--u-color-canvas-2)]" />
      </div>
    </div>
  );
}

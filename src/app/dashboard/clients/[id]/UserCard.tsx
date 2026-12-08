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
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 animate-pulse rounded-full bg-slate-100" />
          <div className="space-y-2">
            <div className="h-4 w-24 animate-pulse rounded bg-slate-100" />
            <div className="h-6 w-48 animate-pulse rounded bg-slate-100" />
            <div className="h-3 w-32 animate-pulse rounded bg-slate-100" />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="h-5 w-32 animate-pulse rounded bg-slate-100" />
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="h-40 animate-pulse rounded-xl bg-slate-100" />
          <div className="h-40 animate-pulse rounded-xl bg-slate-100" />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="h-48 animate-pulse rounded-2xl border border-slate-200 bg-white shadow-sm" />
        <div className="h-48 animate-pulse rounded-2xl border border-slate-200 bg-white shadow-sm" />
      </div>
    </div>
  );
}

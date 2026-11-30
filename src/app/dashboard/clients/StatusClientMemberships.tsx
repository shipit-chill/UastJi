"use client";
import Button from "@/app/components/Button";
import { getMembershipStatus } from "@/lib/membershipStatus";
import { Membership } from "@prisma/client";
import { useEffect, useState } from "react";
import { getMemberships } from "./actions";
import MembershipStatusBadge from "./MembershipStatusBadge";

const VISIBLE_COUNT = 2;

const StatusClientMemberships = ({ clientId }: { clientId: string }) => {
  const [result, setResult] = useState<Membership[] | string | null>(null);
  const [showStatuses, setShowStatuses] = useState<boolean>(true);

  useEffect(() => {
    let active = true;

    const fetchData = async () => {
      const response = await getMemberships(clientId);
      if (active) setResult(response);
    };

    fetchData();

    return () => {
      active = false;
    };
  }, [clientId]);

  if (result === null) {
    return (
      <div className="space-y-2" aria-hidden="true">
        <span className="block h-9 animate-pulse rounded-lg bg-slate-100" />
        <span className="block h-9 w-3/4 animate-pulse rounded-lg bg-slate-100" />
      </div>
    );
  }

  if (typeof result === "string" || result.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-500">
        {typeof result === "string"
          ? result
          : "Абонементов пока нет — добавьте первый в профиле клиента."}
      </p>
    );
  }

  const hiddenCount = result.length - VISIBLE_COUNT;

  return (
    <div className="flex flex-col gap-2">
      <ul className="flex flex-col gap-2">
        {result.map((item, i) => {
          const statusMembership = getMembershipStatus(item);
          if (i >= VISIBLE_COUNT && showStatuses) {
            return null;
          }

          return (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 bg-slate-50/60 px-3 py-2"
            >
              <p className="min-w-0 truncate text-sm font-medium text-slate-900">
                {item.name}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <span className="hidden text-xs text-slate-500 sm:inline">
                  осталось {item.remainingSessions}
                </span>
                <MembershipStatusBadge status={statusMembership} />
              </div>
            </li>
          );
        })}
      </ul>

      {hiddenCount > 0 && (
        <Button
          size="sm"
          variant="ghost"
          className="self-start px-2"
          aria-expanded={!showStatuses}
          onClick={() => {
            setShowStatuses((prev) => !prev);
          }}
        >
          {showStatuses ? `Показать ещё ${hiddenCount}` : "Свернуть"}
          <span
            aria-hidden="true"
            className={`transition-transform ${showStatuses ? "" : "rotate-180"}`}
          >
            ⌄
          </span>
        </Button>
      )}
    </div>
  );
};

export default StatusClientMemberships;

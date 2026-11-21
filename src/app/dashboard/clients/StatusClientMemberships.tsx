"use client";
import Button from "@/app/components/Button";
import { getMembershipStatus } from "@/lib/membershipStatus";
import { Membership } from "@prisma/client";
import { useEffect, useState } from "react";
import { getMemberships } from "./actions";
import MembershipStatusBadge from "./MembershipStatusBadge";

const StatusClientMemberships = ({ clientId }: { clientId: string }) => {
  const [result, setResult] = useState<Membership[] | string>(
    "Абонементы отстутсвуют.",
  );
  const [showStatuses, setShowStatuses] = useState<boolean>(true);

  useEffect(() => {
    const fethData = async () => {
      const response = await getMemberships(clientId);
      setResult(response);
    };
    fethData();
  }, [clientId]);

  if (typeof result === "string")
    return (
      <p className="rounded-lg border border-dashed border-slate-200 bg-white px-3 py-4 text-sm text-slate-500">
        {result}
      </p>
    );

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-3 sm:p-4">
      <ul className="flex flex-col gap-2">
        {result.map((item, i) => {
          const statusMembership = getMembershipStatus(item);
          if (i + 1 >= 3 && showStatuses) {
            return null;
          }

          return (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 bg-white px-3 py-2"
            >
              <p className="min-w-0 truncate text-sm font-medium text-slate-900">
                {item.name}
              </p>
              <MembershipStatusBadge status={statusMembership} />
            </li>
          );
        })}
      </ul>

      {result.length > 2 && (
        <Button
          size="sm"
          className="self-end"
          aria-expanded={!showStatuses}
          onClick={() => {
            setShowStatuses((prev) => !prev);
          }}
          variant={showStatuses ? "primary" : "secondary"}
        >
          {showStatuses
            ? `Показать еще + ${result.length - 2}x`
            : `Скрыть  ${result.length - 2}x`}
        </Button>
      )}
    </div>
  );
};

export default StatusClientMemberships;

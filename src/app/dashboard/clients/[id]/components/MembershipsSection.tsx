"use client";
import type { Membership } from "@prisma/client";
import Button from "@/app/components/Button";
import { formattedDate } from "@/app/utils/date";
import EmptyState from "./EmptyState";
import UniversalForm, {
  FormState,
} from "@/app/components/UniversalForm/UniversalForm";
import { membershipsFields } from "../fields";
import { createMembership } from "../action";
import { useSelection } from "../provider/SectionWrapper";
import { getMembershipStatus } from "@/lib/membershipStatus";
import MembershipStatusBadge from "../../MembershipStatusBadge";

type MembershipsSectionProps = {
  membership: Membership[];
  clientId: string;
};

export const initialMembershipsState: FormState = {
  success: true,
  error: null,
  fieldErrors: {},
};
export default function MembershipsSection({
  clientId,
  membership,
}: MembershipsSectionProps) {
  const {
    handleSelect,
    selectedIdArr,
    handleRemoveSelect,
    errorListSelectedId,
  } = useSelection();

  const handleClick = (id: string, isSelected: boolean) => {
    if (isSelected) handleRemoveSelect(id);
    else if (!isSelected) handleSelect(id);
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Абонементы</h2>
          <p className="mt-1 text-sm text-slate-500">
            История абонементов клиента.
          </p>
        </div>

        <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-4 sm:p-5">
          <UniversalForm
            action={createMembership.bind(null, clientId)}
            initialState={initialMembershipsState}
            fields={membershipsFields}
            submitLabel="Добавить абонемент"
            pendingLabel="Добавление абонемента…"
            className="grid gap-4 sm:grid-cols-2 sm:[&>button]:col-span-2"
          />
        </div>
      </div>

      {membership.length === 0 ? (
        <EmptyState
          title="У клиента пока нет абонементов"
          description="Начислите первый абонемент, чтобы отслеживать остаток занятий."
        />
      ) : (
        <div className="mt-6 border-t border-slate-100 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-500">
              Выбрано:{" "}
              <span className="font-semibold text-slate-900">
                {selectedIdArr.length}
              </span>{" "}
              из {membership.length}
            </p>

            <Button
              size="sm"
              variant="ghost"
              onClick={() => handleRemoveSelect(undefined, true)}
              disabled={selectedIdArr.length === 0}
            >
              Сбросить выбор
            </Button>
          </div>

          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {membership.map((item) => {
              const membershipCreated = formattedDate(item.createdAt);
              const expiresAtDate = formattedDate(item.expiresAt);

              const isSelected = selectedIdArr.some((id) => id === item.id);
              const isError =
                errorListSelectedId.some((id) => id === item.id) && isSelected;
              const status = getMembershipStatus(item);

              return (
                <li
                  key={item.id}
                  className={`flex flex-col gap-3 rounded-xl border p-4 transition-colors ${
                    isError
                      ? "border-red-300 bg-red-50/40"
                      : isSelected
                        ? "border-blue-300 bg-blue-50/40 ring-2 ring-blue-500/20"
                        : "border-slate-200 bg-slate-50/60"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                        Абонемент
                      </p>
                      <p className="mt-1 truncate text-sm font-semibold text-slate-900">
                        {item.name}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
                      <MembershipStatusBadge status={status} />
                      <span className="shrink-0 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                        {item.remainingSessions} из {item.totalSessions}
                      </span>
                    </div>
                  </div>

                  <dl className="space-y-2 text-sm">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-slate-500">Создан</dt>
                      <dd className="text-slate-900">{membershipCreated}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-slate-500">Всего занятий</dt>
                      <dd className="text-slate-900">{item.totalSessions}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-slate-500">Осталось</dt>
                      <dd className="font-medium text-slate-900">
                        {item.remainingSessions}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-slate-500">Действует до</dt>
                      <dd className="text-slate-900">{expiresAtDate}</dd>
                    </div>
                  </dl>

                  <Button
                    className="mt-auto w-full"
                    variant={isSelected ? "secondary" : "primary"}
                    onClick={() => handleClick(item.id, isSelected)}
                  >
                    {isSelected ? "Выбран" : "Выбрать"}
                  </Button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}

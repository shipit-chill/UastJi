"use client";
import type { Membership } from "@prisma/client";
import Button from "@/app/components/Button";
import { formattedDate } from "@/app/utils/date";
import EmptyState from "./EmptyState";
import UniversalForm, { FormState } from "@/app/components/UniversalForm";
import { membershipsFields } from "../fields";
import { createMembership } from "../action";
import { useSelection } from "../provider/SectionWrapper";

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
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm items-center flex flex-col gap-1">
      <div className="flex flex-col justify-center flex-1 gap-4  w-full">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Абонементы</h2>
          <p className="mt-1 text-sm text-slate-500">
            История абонементов клиента.
          </p>
        </div>

        <UniversalForm
          action={createMembership.bind(null, clientId)}
          initialState={initialMembershipsState}
          fields={membershipsFields}
          submitLabel="Добавить абонемент"
          pendingLabel="Добавление абонемента…"
          className="mt-6 space-y-4 w-full block"
        />
      </div>

      {membership.length === 0 ? (
        <EmptyState
          title="У клиента пока нет абонементов"
          description="Начислите первый абонемент, чтобы отслеживать остаток занятий."
        />
      ) : (
        <>
          <Button
            variant="danger"
            fullWidth
            onClick={() => handleRemoveSelect(undefined, true)}
          >
            Убрать все выборы
          </Button>

          <ul className="mt-5 grid gap-3 sm:grid-cols-2  w-full">
            {membership.map((item) => {
              const membershipCreated = formattedDate(item.createdAt);
              const expiresAtDate = formattedDate(item.expiresAt);

              const isSelected = selectedIdArr.some((id) => id === item.id);
              const isError =
                errorListSelectedId.some((id) => id === item.id) && isSelected;

              return (
                <li
                  key={item.id}
                  className={`rounded-xl border ${isError ? "border-red-600" : "border-slate-300"} bg-slate-50/60 p-4 flex flex-col gap-3`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium text-slate-900">
                      Абонемент
                    </p>
                    <span className="shrink-0 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                      {item.remainingSessions} из {item.totalSessions}
                    </span>
                  </div>

                  <dl className="mt-4 space-y-2 text-sm">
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
                    className={"w-full h-full"}
                    variant={isSelected ? "secondary" : "primary"}
                    onClick={() => handleClick(item.id, isSelected)}
                  >
                    {`${isSelected ? "Выбран" : "Выбрать"}`}
                  </Button>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}

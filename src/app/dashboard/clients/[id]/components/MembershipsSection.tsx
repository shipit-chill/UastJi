"use client";
import type { Membership } from "@prisma/client";

import Button from "@/app/components/Button";
import EmptyState from "@/app/components/EmptyState";
import UniversalForm from "@/app/components/UniversalForm/UniversalForm";
import { Icon } from "@/app/components/ui/Icon";
import { clients as clientsContent } from "@/content/clients";
import { formattedDate } from "@/lib/date";
import { getMembershipStatus } from "@/lib/membershipStatus";

import MembershipStatusBadge from "../../components/MembershipStatusBadge";
import { createMembership } from "../action";
import { membershipsFields } from "../fields";
import { useSelection } from "../selection/SectionWrapper";
import { initialMembershipsState } from "../state";

type MembershipsSectionProps = {
  membership: Membership[];
  clientId: string;
};

const content = clientsContent.profile.memberships;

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
    <section className="u-card overflow-hidden">
      <div className="u-panel-head">
        <div>
          <h2>{content.title}</h2>
          <p>{content.subtitle}</p>
        </div>
      </div>

      <div className="px-4 pb-4 sm:px-5">
        <div className="rounded-[var(--u-radius-lg)] border border-[var(--u-color-line-soft)] bg-[var(--u-color-raised)] p-4 sm:p-5">
          <p className="mb-3 flex items-center gap-1.5 text-[0.76rem] font-semibold text-[var(--u-color-ink-soft)]">
            <Icon
              name="plus"
              size={14}
              className="text-[var(--u-color-brand)]"
            />
            {content.form}
          </p>
          <UniversalForm
            action={createMembership.bind(null, clientId)}
            initialState={initialMembershipsState}
            fields={membershipsFields}
            submitLabel={content.submit}
            pendingLabel={content.pending}
            className="grid gap-4 sm:grid-cols-2 sm:[&>button]:col-span-2"
          />
        </div>
      </div>

      {membership.length === 0 ? (
        <div className="px-4 pb-5 sm:px-5">
          <EmptyState
            title={content.emptyTitle}
            description={content.emptyDescription}
          />
        </div>
      ) : (
        <div className="border-t border-[var(--u-color-line-soft)] px-4 py-4 sm:px-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[0.78rem] text-[var(--u-color-subtle)]">
              {content.selected}:{" "}
              <span className="font-semibold text-[var(--u-color-ink)]">
                {selectedIdArr.length}
              </span>{" "}
              {content.of} {membership.length}
            </p>

            <Button
              size="sm"
              variant="ghost"
              onClick={() => handleRemoveSelect(undefined, true)}
              disabled={selectedIdArr.length === 0}
            >
              {content.reset}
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
                  className={`flex flex-col gap-3 rounded-[var(--u-radius-lg)] border p-4 transition-colors ${
                    isError
                      ? "border-[var(--u-color-danger-line)] bg-[var(--u-color-danger-soft)]"
                      : isSelected
                        ? "border-[var(--u-color-brand)] bg-[var(--u-color-brand-soft)] ring-2 ring-[var(--u-color-brand-ring)]"
                        : "border-[var(--u-color-line)] bg-[var(--u-color-raised)]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[0.66rem] font-semibold tracking-wide text-[var(--u-color-faint)] uppercase">
                        {content.itemKicker}
                      </p>
                      <p className="mt-1 truncate text-[0.84rem] font-semibold text-[var(--u-color-ink)]">
                        {item.name}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
                      <MembershipStatusBadge status={status} />
                      <span className="u-badge u-badge--info">
                        {item.remainingSessions} {content.remainingBadge}{" "}
                        {item.totalSessions}
                      </span>
                    </div>
                  </div>

                  <dl className="space-y-2 text-[0.78rem]">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[var(--u-color-subtle)]">
                        {content.created}
                      </dt>
                      <dd className="text-[var(--u-color-ink)]">
                        {membershipCreated}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[var(--u-color-subtle)]">
                        {content.total}
                      </dt>
                      <dd className="text-[var(--u-color-ink)]">
                        {item.totalSessions}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[var(--u-color-subtle)]">
                        {content.remaining}
                      </dt>
                      <dd className="font-medium text-[var(--u-color-ink)]">
                        {item.remainingSessions}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[var(--u-color-subtle)]">
                        {content.expires}
                      </dt>
                      <dd className="text-[var(--u-color-ink)]">
                        {expiresAtDate}
                      </dd>
                    </div>
                  </dl>

                  <Button
                    className="mt-auto w-full"
                    variant={isSelected ? "secondary" : "primary"}
                    onClick={() => handleClick(item.id, isSelected)}
                  >
                    {isSelected ? content.selectedButton : content.select}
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

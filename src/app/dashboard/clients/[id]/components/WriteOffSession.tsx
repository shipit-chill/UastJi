"use client";

import { useEffect, useState, useTransition } from "react";

import Button from "@/app/components/Button";
import { useErrorNotifications } from "@/app/components/NotificationProvider";
import { FormState } from "@/app/components/UniversalForm/UniversalForm";
import { Icon } from "@/app/components/ui/Icon";
import { clients as clientsContent } from "@/content/clients";

import { initialCreateSession } from "../../config";
import { FormStateWithErrorsArr, createSession } from "../action";
import { useSelection } from "../selection/SectionWrapper";

type state = "confirm" | "default";

const content = clientsContent.profile.sessions;

const WriteOffSession = ({ clientId }: { clientId: string | undefined }) => {
  const { showError } = useErrorNotifications();
  const [result, setResult] = useState<FormState | FormStateWithErrorsArr>(
    initialCreateSession,
  );
  const [isPending, startTransition] = useTransition();

  const [toggleWriteOff, setToggleWriteOff] = useState<state>("default");
  const { selectedIdArr, handleErrorListSelected, handleRemoveSelect } =
    useSelection();
  const hasSelection = selectedIdArr.length > 0;

  const handleClick = () => {
    if (!hasSelection) return;

    if (toggleWriteOff === "default") {
      setToggleWriteOff("confirm");
    } else if (toggleWriteOff === "confirm") {
      startTransition(async () => {
        const response = await createSession(clientId, selectedIdArr);
        setResult(response);
        if (response.success) handleRemoveSelect(undefined, true);
      });

      setToggleWriteOff("default");
    }
  };

  useEffect(() => {
    if (!result.success) {
      showError(result.error);
      if (
        Array.isArray(result.fieldErrors) &&
        result.fieldErrors.every((item) => typeof item === "string")
      )
        handleErrorListSelected(result.fieldErrors);
    }
  }, [result, showError, handleErrorListSelected]);

  return (
    <div className="flex flex-col gap-2">
      {toggleWriteOff === "confirm" && (
        <p className="flex items-start gap-2 rounded-[var(--u-radius-md)] border border-[var(--u-color-danger-line)] bg-[var(--u-color-danger-soft)] px-3 py-2 text-[0.78rem] text-[var(--u-color-danger)]">
          <Icon name="alert" size={15} className="mt-0.5 shrink-0" />
          {content.confirmText}
        </p>
      )}

      {!hasSelection && (
        <p className="text-[0.72rem] text-[var(--u-color-faint)]">
          {content.noSelection}
        </p>
      )}

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <Button
          variant={toggleWriteOff === "confirm" ? "danger" : "primary"}
          className="w-full sm:flex-1"
          onClick={handleClick}
          loading={isPending}
          disabled={!hasSelection}
        >
          <Icon name="check" size={15} />
          {toggleWriteOff === "confirm"
            ? content.confirmWriteOff
            : content.writeOff}
        </Button>

        {toggleWriteOff === "confirm" && (
          <Button
            variant="ghost"
            className="w-full sm:w-auto"
            onClick={() => setToggleWriteOff("default")}
          >
            {content.cancel}
          </Button>
        )}
      </div>
    </div>
  );
};

export default WriteOffSession;

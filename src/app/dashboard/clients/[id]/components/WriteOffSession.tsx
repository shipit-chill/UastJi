"use client";

import { useEffect, useState, useTransition } from "react";

import Button from "@/app/components/Button";
import { useErrorNotifications } from "@/app/components/NotificationProvider";
import { FormState } from "@/app/components/UniversalForm/UniversalForm";

import { initialCreateSession } from "../../config";
import { FormStateWithErrorsArr, createSession } from "../action";
import { useSelection } from "../selection/SectionWrapper";

type state = "confirm" | "default";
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
        <p className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          <span
            aria-hidden="true"
            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-xs font-bold text-red-600"
          >
            !
          </span>
          Занятие будет списано с выбранных абонементов. Подтвердите действие.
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
          {toggleWriteOff === "confirm"
            ? "Подтвердить списание"
            : "Списать занятие (x1)"}
        </Button>

        {toggleWriteOff === "confirm" && (
          <Button
            variant="ghost"
            className="w-full sm:w-auto"
            onClick={() => setToggleWriteOff("default")}
          >
            Отмена
          </Button>
        )}
      </div>
    </div>
  );
};

export default WriteOffSession;

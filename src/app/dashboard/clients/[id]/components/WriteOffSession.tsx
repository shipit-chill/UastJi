"use client";

import Button from "@/app/components/Button";
import { useEffect, useState, useTransition } from "react";
import { createSession, FormStateWithErrorsArr } from "../action";
import { FormState } from "@/app/components/UniversalForm";
import { initialCreateSession } from "../../config";
import { useErrorNotifications } from "@/app/components/NotificationProvider";
import { useSelection } from "../provider/SectionWrapper";

type state = "confirm" | "default";
const WriteOffSession = ({ clientId }: { clientId: string | undefined }) => {
  const { showError } = useErrorNotifications();
  const [result, setResult] = useState<FormState | FormStateWithErrorsArr>(
    initialCreateSession,
  );
  const [isPending, startTransition] = useTransition();

  const [toggleWriteOff, setToggleWriteOff] = useState<state>("default");
  const { selectedIdArr, handleErrorListSelected } = useSelection();
  const handleClick = () => {
    if (toggleWriteOff === "default") {
      setToggleWriteOff("confirm");
    } else if (toggleWriteOff === "confirm") {
      startTransition(async () => {
        const response = await createSession(clientId, selectedIdArr);
        setResult(response);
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
  }, [result, showError]);

  return (
    <div className="flex flex-col gap-2">
      {toggleWriteOff === "confirm" && (
        <p className="text-sm text-red-600">
          Занятие будет списано с выбранных абонементов. Подтвердите действие.
        </p>
      )}

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <Button
          variant={toggleWriteOff === "confirm" ? "danger" : "primary"}
          className="w-full sm:flex-1"
          onClick={handleClick}
          loading={isPending}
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

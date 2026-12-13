"use client";

import { useActionState, useEffect, useId } from "react";

import Button from "../Button";
import { useErrorNotifications } from "../NotificationProvider";
import { FormState, UniversalFormProps } from "./types";

export type {
  FormFieldConfig,
  FormFields,
  FormState,
  UniversalFormProps,
} from "./types";

export default function UniversalForm<S extends FormState>({
  action,
  initialState,
  fields,
  submitLabel,
  pendingLabel,
  className = "space-y-4",
  fullWidth = true,
}: UniversalFormProps<S>) {
  const [state, formAction, isPending] = useActionState(
    action as unknown as (
      state: FormState,
      formData: FormData,
    ) => FormState | Promise<FormState>,
    initialState as FormState,
  );
  const { showError } = useErrorNotifications();
  const formId = useId();

  const fieldErrors = state.fieldErrors ?? {};

  useEffect(() => {
    if (!state.success) {
      showError(state.error);
    }
  }, [state, showError]);

  return (
    <form className={className} action={formAction} noValidate>
      {Object.entries(fields).map(([name, field]) => {
        const fieldId = `${formId}-${name}`;
        const errorId = `${fieldId}-error`;
        const errors = fieldErrors[name] ?? [];
        const hasErrors = errors.length > 0;

        return (
          <div key={name} className="u-field">
            <label htmlFor={fieldId} className="u-label">
              {field.label}
              {field.hint ? (
                <span className="u-label__hint">{field.hint}</span>
              ) : null}
            </label>

            <input
              id={fieldId}
              name={name}
              type={field.type ?? "text"}
              placeholder={field.placeholder}
              autoComplete={field.autoComplete}
              required={field.required}
              minLength={field.minLength}
              maxLength={field.maxLength}
              inputMode={field.inputMode}
              disabled={field.disabled}
              aria-invalid={hasErrors || undefined}
              aria-describedby={hasErrors ? errorId : undefined}
              className={`u-input${hasErrors ? "u-input--invalid" : ""}`}
            />

            {hasErrors ? (
              <div id={errorId} className="u-error">
                {errors?.map((error, index) => (
                  <p key={index}>{error}</p>
                ))}
              </div>
            ) : null}
          </div>
        );
      })}

      <Button type="submit" fullWidth={fullWidth} loading={isPending}>
        {isPending ? (pendingLabel ?? submitLabel) : submitLabel}
      </Button>
    </form>
  );
}

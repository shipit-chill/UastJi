"use client";

import {
  HTMLInputTypeAttribute,
  useActionState,
  useEffect,
  useId,
} from "react";
import Button, { ButtonVariant } from "./Button";
import { useErrorNotifications } from "./NotificationProvider";

export type FormFieldConfig = {
  label: string;
  type?: HTMLInputTypeAttribute;
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  inputMode?: "text" | "tel" | "email" | "numeric" | "decimal" | "url";
  hint?: string;
  disabled?: boolean;
};

export type FormFields = Record<string, FormFieldConfig>;

export type FormState = {
  success: boolean;
  error: string | null;
  fieldErrors: Record<string, string[] | undefined>;
};

export type UniversalFormProps<S extends FormState> = {
  action: (state: S, formData: FormData) => S | Promise<S>;
  initialState: S;
  fields: FormFields;
  submitLabel: string;
  pendingLabel?: string;
  className?: string;
  fullWidth?: boolean;
};

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500";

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

  const fieldErrors = state.fieldErrors;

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
          <div key={name} className="space-y-1.5">
            <label
              htmlFor={fieldId}
              className="block text-sm font-medium text-slate-700"
            >
              {field.label}
              {field.hint ? (
                <span className="ml-1 font-normal text-slate-400">
                  {field.hint}
                </span>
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
              className={inputClass}
            />

            {hasErrors ? (
              <div id={errorId} className="space-y-0.5 text-sm text-red-600">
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

import { HTMLInputTypeAttribute } from "react";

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

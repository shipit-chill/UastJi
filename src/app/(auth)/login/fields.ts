import type { FormFields } from "@/app/components/UniversalForm/UniversalForm";
import { auth } from "@/content/auth";

export const loginFields = {
  email: {
    label: auth.registration.fields.email.label,
    type: "email",
    autoComplete: "email",
    placeholder: auth.registration.fields.email.placeholder,
    required: true,
  },
  password: {
    label: auth.registration.fields.password.label,
    type: "password",
    autoComplete: "current-password",
    placeholder: auth.registration.fields.password.placeholder,
    required: true,
    minLength: 8,
    maxLength: 32,
  },
} satisfies FormFields;

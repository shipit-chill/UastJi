import type { FormFields } from "@/app/components/UniversalForm/UniversalForm";

export const loginFields = {
  email: {
    label: "Email",
    type: "email",
    autoComplete: "email",
    placeholder: "you@example.com",
    required: true,
  },
  password: {
    label: "Пароль",
    type: "password",
    autoComplete: "current-password",
    placeholder: "••••••••",
    required: true,
    minLength: 8,
    maxLength: 32,
  },
} satisfies FormFields;

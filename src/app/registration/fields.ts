import type { FormFields } from "@/app/components/UniversalForm/UniversalForm";

export const registrationFields = {
  email: {
    label: "Email",
    type: "email",
    autoComplete: "email",
    placeholder: "you@example.com",
    required: true,
  },
  name: {
    label: "Имя",
    type: "text",
    autoComplete: "name",
    placeholder: "Ваше имя",
    required: true,
    minLength: 2,
    maxLength: 32,
  },
  password: {
    label: "Пароль",
    type: "password",
    autoComplete: "new-password",
    placeholder: "••••••••",
    required: true,
    minLength: 8,
    maxLength: 32,
  },
} satisfies FormFields;

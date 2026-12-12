import type { FormFields } from "@/app/components/UniversalForm/UniversalForm";
import { auth } from "@/content/auth";

const fields = auth.registration.fields;

export const registrationFields = {
  email: {
    label: fields.email.label,
    type: "email",
    autoComplete: "email",
    placeholder: fields.email.placeholder,
    required: true,
  },
  name: {
    label: fields.name.label,
    type: "text",
    autoComplete: "name",
    placeholder: fields.name.placeholder,
    required: true,
    minLength: 2,
    maxLength: 32,
  },
  password: {
    label: fields.password.label,
    type: "password",
    autoComplete: "new-password",
    placeholder: fields.password.placeholder,
    hint: fields.password.hint,
    required: true,
    minLength: 8,
    maxLength: 32,
  },
} satisfies FormFields;

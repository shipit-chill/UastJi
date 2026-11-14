import type { FormFields } from "@/app/components/UniversalForm";

export const createClientFields = {
  name: {
    label: "Имя",
    type: "text",
    placeholder: "Имя клиента",
    required: true,
    minLength: 1,
    maxLength: 32,
  },
  phone: {
    label: "Телефон",
    hint: "(необязательно)",
    type: "tel",
    inputMode: "tel",
    placeholder: "+7 (___) ___-__-__",
  },
} satisfies FormFields;

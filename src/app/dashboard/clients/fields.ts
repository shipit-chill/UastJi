import type { FormFields } from "@/app/components/UniversalForm/UniversalForm";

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

export const findClientsFields = {
  name: {
    label: "Поиск клиента по имени",
    type: "text",
    placeholder: "Введите имя клиента",
  },
  phone: {
    label: "Поиск клиента по номеру телефона",
    type: "tel",
    inputMode: "tel",
    maxLength: 32,
    placeholder: "Введите номер телефона клиента",
  },
} satisfies FormFields;

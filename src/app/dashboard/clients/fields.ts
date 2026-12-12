import type { FormFields } from "@/app/components/UniversalForm/UniversalForm";
import { clients } from "@/content/clients";

export const createClientFields = {
  name: {
    label: clients.list.fields.name.label,
    type: "text",
    placeholder: clients.list.fields.name.placeholder,
    required: true,
    minLength: 1,
    maxLength: 32,
  },
  phone: {
    label: clients.list.fields.phone.label,
    hint: clients.list.fields.phone.hint,
    type: "tel",
    inputMode: "tel",
    placeholder: clients.list.fields.phone.placeholder,
  },
} satisfies FormFields;

export const findClientsFields = {
  name: {
    label: clients.list.all.searchName,
    type: "text",
    placeholder: clients.list.all.searchNamePlaceholder,
  },
  phone: {
    label: clients.list.all.searchPhone,
    type: "tel",
    inputMode: "tel",
    maxLength: 32,
    placeholder: clients.list.all.searchPhonePlaceholder,
  },
} satisfies FormFields;

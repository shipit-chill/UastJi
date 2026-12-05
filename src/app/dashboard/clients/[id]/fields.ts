import type { FormFields } from "@/app/components/UniversalForm/UniversalForm";

export const membershipsFields = {
  sessionsCount: {
    label: "Кол-во занятий",
    type: "number",
    placeholder: "Количество доступных занятий в абонементе",
    required: true,
  },
  expiresAt: {
    label: "Дата окончания",
    required: true,
    type: "date",
    inputMode: "text",
    placeholder: "Дата истечения абонемента",
  },
  name: {
    label: "Наименование абонемента",
    type: "text",
    inputMode: "text",
    placeholder: "Наименование абонемента",
  },
} satisfies FormFields;

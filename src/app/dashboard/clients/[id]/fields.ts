import type { FormFields } from "@/app/components/UniversalForm";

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
} satisfies FormFields;

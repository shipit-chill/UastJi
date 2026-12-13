import type { FormFields } from "@/app/components/UniversalForm/UniversalForm";
import { clients as clientsContent } from "@/content/clients";

const fields = clientsContent.profile.memberships.fields;

export const membershipsFields = {
  sessionsCount: {
    label: fields.sessionsCount.label,
    type: "number",
    placeholder: fields.sessionsCount.placeholder,
    required: true,
  },
  expiresAt: {
    label: fields.expiresAt.label,
    required: true,
    type: "date",
    inputMode: "text",
    placeholder: fields.expiresAt.placeholder,
  },
  name: {
    label: fields.name.label,
    type: "text",
    inputMode: "text",
    placeholder: fields.name.placeholder,
  },
} satisfies FormFields;

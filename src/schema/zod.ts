import z, { object, string } from "zod";

export const signInSchema = object({
  email: string({ error: "field is required" })
    .trim()
    .toLowerCase()
    .min(1, { error: "field is required." })
    .email({ error: "Invalid email." }),
  password: string({ error: "field is required." })
    .min(8, { error: "Password must be more than 8 characters." })
    .max(32, { error: "Password must be less than 32 characters." }),
});

export const registrationSchema = signInSchema.extend({
  name: string({ error: "field is required." })
    .trim()
    .min(2, { error: "Name must be at least 2 characters." })
    .max(32, { error: "Name must be less than 32 characters." }),
});

export const createClientSchema = object({
  name: string({ error: "field is required." })
    .min(1, { error: "field is required." })
    .max(32, { error: "Name must be less than 32 characters." })
    .trim()
    .toLowerCase(),

  phone: string()
    .nullish()
    .transform((val, ctx) => {
      if (!val) return null;
      const digits = val.replace(/\D/g, "");
      if (digits.length !== 11) {
        ctx.addIssue({
          code: "custom",
          message: "Номер должен содержать ровно 11 цифр",
        });
        return z.NEVER;
      }

      return digits || null;
    })
    .pipe(
      z
        .string()
        .length(11, "Номер должен содержать минимум 11 цифр")
        .max(11, "Слишком много цифр")
        .nullable(),
    ),
});

function parseDateParts(str: string) {
  if (/^\d{2}\.\d{2}\.\d{4}$/.test(str)) {
    const [day, month, year] = str.split(".").map(Number);
    return { year, month, day };
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(str)) {
    const [year, month, day] = str.split("-").map(Number);
    return { year, month, day };
  }
  return null;
}

export const createMembershipSchema = object({
  expiresAt: z
    .string({ message: "Поле обязательно для заполнения" })
    .trim()
    .min(1, "Поле обязательно для заполнения")
    .refine(
      (str) => {
        const parts = parseDateParts(str);
        if (!parts) return false;
        const { year, month, day } = parts;
        const date = new Date(Date.UTC(year, month - 1, day));
        return (
          date.getUTCFullYear() === year &&
          date.getUTCMonth() === month - 1 &&
          date.getUTCDate() === day
        );
      },
      { message: "Некорректная дата (используйте ДД.ММ.ГГГГ или ГГГГ-ММ-ДД)" },
    )
    .transform((str) => {
      const { year, month, day } = parseDateParts(str)!;
      return new Date(Date.UTC(year, month - 1, day));
    })
    .refine(
      (dateObj) => {
        const now = new Date();
        const todayUTC = Date.UTC(
          now.getUTCFullYear(),
          now.getUTCMonth(),
          now.getUTCDate(),
        );

        return dateObj.getTime() > todayUTC;
      },
      {
        message:
          "Дата должна быть в будущем (сегодня и прошедшие даты запрещены)",
      },
    ),
  sessionsCount: z
    .number({ error: "field is must be number." })
    .int({ error: "field is must be int." })
    .positive({ error: "field is must be positive." }),

  name: z
    .string({ error: "field is must be string." })
    .nullable()
    .transform((val) => val ?? "Без названия")
    .optional(),
});

export const createSessionSchema = object({
  clientId: z.string().cuid({ error: "Такого клиента нету." }),
  membershipId: z.string().cuid({ error: "Такого абонемента нету." }),
});

export const findClientSchema = object({
  name: string({ error: "field is required." })
    .max(32, { error: "Name must be less than 32 characters." })

    .trim()
    .toLowerCase()
    .nullish(),
  phone: string()
    .nullish()
    .transform((val) => {
      if (!val) return null;
      const digits = val.replace(/\D/g, "");
      return digits || null;
    })
    .pipe(z.string().max(11, "Слишком много цифр").nullable()),
});

export const pageSchema = z.coerce.number().int().min(1).max(10_000).catch(1);
export const tabSchema = z.enum(["sessions", "purchase"]).catch("sessions");

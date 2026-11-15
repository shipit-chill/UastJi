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
    .max(32, { error: "Name must be less than 32 characters." }),

  phone: string({ error: "field is required." })
    .transform((val) => val.replace(/\s+/g, ""))
    .pipe(
      z
        .string()
        .regex(/^\+?\d{11}$/, {
          message: "The phone number must contain exactly 11 digits.",
        })
        .length(11, {
          error: "The phone number must contain exactly 11 digits.",
        }),
    )

    .optional(),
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
        // Сбрасываем время у "сегодня" до начала дня в UTC (или по локальному времени, в зависимости от логики)
        const now = new Date();
        const todayUTC = Date.UTC(
          now.getUTCFullYear(),
          now.getUTCMonth(),
          now.getUTCDate(),
        );

        // dateObj уже UTC полночь, сравниваем с todayUTC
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
});

export const createSessionSchema = object({
  clientId: z.string().cuid({ error: "Такого клиента нету." }),
  membershipId: z.string().cuid({ error: "Такого абонемента нету." }),
});

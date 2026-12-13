import z, { object, string } from "zod";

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

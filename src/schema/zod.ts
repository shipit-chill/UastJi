import { object, string } from "zod";

export const signInSchema = object({
  email: string({ error: "Email is required" })
    .trim()
    .toLowerCase()
    .min(1, { error: "Email is required" })
    .email({ error: "Invalid email" }),
  password: string({ error: "Password is required" })
    .min(8, { error: "Password must be more than 8 characters" })
    .max(32, { error: "Password must be less than 32 characters" }),
});

export const registrationSchema = signInSchema.extend({
  name: string({ error: "Name is required" })
    .trim()
    .min(2, { error: "Name must be at least 2 characters" })
    .max(32, { error: "Name must be less than 32 characters" }),
});

export const createClientSchema = object({
  name: string({ error: "Name is required" })
    .min(1, { error: "Name is required" })
    .max(32, { error: "Name must be less than 32 characters" }),

  phone: string({ error: "Phone is required" })
    .length(11, {
      error: "The phone number must contain exactly 11 digits.",
    })
    .optional(),
});

import { object, string } from "zod";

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

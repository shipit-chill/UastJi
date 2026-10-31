import { object, string } from "zod";

export const signInSchema = object({
  email: string({ error: "Email is required" })
    .min(1, { error: "Email is required" })
    .email({ error: "Invalid email" }),
  password: string({ error: "Password is required" })
    .min(8, { error: "Password must be more than 8 characters" })
    .max(32, { error: "Password must be less than 32 characters" }),
});

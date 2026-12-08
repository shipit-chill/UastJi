import z from "zod";

export const tabSchema = z.enum(["sessions", "purchase"]).catch("sessions");

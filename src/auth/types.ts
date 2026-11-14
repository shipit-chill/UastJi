import { User } from "@prisma/client";

export type AuthUser = Pick<
  User,
  "id" | "email" | "name" | "createdAt" | "updatedAt" | "telegramChatId"
>;

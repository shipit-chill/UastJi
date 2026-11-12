import "next-auth";
import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      createdAt: Date | string;
      updatedAt: Date | string;
      telegramChatId: string | null;
    } & DefaultSession["user"];
  }

  // Делаем поля необязательными здесь, так как они приходят из БД
  interface User {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    telegramChatId?: string | null;
  }

  interface AdapterUser {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    telegramChatId?: string | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    createdAt: Date | string;
    updatedAt: Date | string;
    telegramChatId: string | null;
  }
}

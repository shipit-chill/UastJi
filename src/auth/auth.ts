import "server-only";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { signInSchema } from "@/schema/zod";
import { getUserFromDb } from "@/app/utils/user";
import bcrypt from "bcryptjs";
import { JWT } from "next-auth/jwt";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        const parsed = signInSchema.safeParse(credentials);
        if (!parsed.success) {
          return null;
        }

        const { email, password } = parsed.data;
        const user = await getUserFromDb(email);
        if (!user) {
          return null;
        }

        if (!user?.password) {
          return null;
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
          return null;
        }

        return {
          name: user.name,
          id: user.id,
          email: user.email,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
          telegramChatId: user.telegramChatId,
        };
      },
    }),
  ],
  
  session: {
    strategy: "jwt",
    maxAge: 604800,
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const u = user as {
          id: string;
          createdAt: Date | string;
          updatedAt: Date | string;
          telegramChatId: string | null;
        };

        token.id = u.id;
        token.createdAt =
          user.createdAt instanceof Date ? u.createdAt.toString() : u.createdAt;
        token.updatedAt = u.updatedAt;
        token.telegramChatId = u.telegramChatId;
      }
      return token;
    },
    async session({ session, token }) {
      const customToken = token as JWT & {
        id: string;
        createdAt: string | Date;
        updatedAt: string | Date;
        telegramChatId: string | null;
      };
      if (session.user && token) {
        session.user.id = customToken.id;
        session.user.createdAt = customToken.createdAt;
        session.user.updatedAt = customToken.updatedAt;
        session.user.telegramChatId = customToken.telegramChatId;
      }
      return session;
    },
  },
});

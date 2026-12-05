import "server-only";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { signInSchema } from "@/schema/zod";
import { createOAuthUser, getUserFromDb } from "@/app/utils/user";
import bcrypt from "bcryptjs";
import { JWT } from "next-auth/jwt";
import Github from "next-auth/providers/github";
import Google from "next-auth/providers/google";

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
        };
      },
    }),
    Github,
    Google,
  ],

  session: {
    strategy: "jwt",
    maxAge: 604800,
  },
  callbacks: {
    async signIn({ user, account }) {
      const oauthProviders = ["github", "google"];

      if (account && oauthProviders.includes(account.provider)) {
        if (!user.email) {
          return "/login?error=NoEmailProvided";
        }

        const existingUser = await getUserFromDb(user.email);

        if (existingUser) {
          if (existingUser.password) {
            return "/login?error=EmailAlreadyExists";
          }
          return true;
        }

        await createOAuthUser({
          email: user.email,
          name: user.name ?? "Пользователь",
        });
      }

      return true;
    },
    async jwt({ token, user, account }) {
      const oauthProviders = ["github", "google"];

      if (account && oauthProviders.includes(account.provider) && user?.email) {
        let dbUser = await getUserFromDb(user.email);

        if (!dbUser) {
          dbUser = await createOAuthUser({
            email: user.email,
            name: user.name ?? "Без имени",
          });
        }

        token.id = dbUser.id;
        token.name = dbUser.name;
        token.createdAt =
          dbUser.createdAt instanceof Date
            ? dbUser.createdAt.toString()
            : dbUser.createdAt;
        token.updatedAt =
          dbUser.updatedAt instanceof Date
            ? dbUser.updatedAt.toString()
            : dbUser.updatedAt;
        return token;
      }
      if (user) {
        const u = user as {
          id: string;
          createdAt: Date | string;
          updatedAt: Date | string;
        };

        token.id = u.id;
        token.createdAt =
          user.createdAt instanceof Date ? u.createdAt.toString() : u.createdAt;
        token.updatedAt = u.updatedAt;
      }
      return token;
    },
    async session({ session, token }) {
      const customToken = token as JWT & {
        id: string;
        createdAt: string | Date;
        updatedAt: string | Date;
      };
      if (session.user && token) {
        session.user.id = customToken.id;
        session.user.createdAt = customToken.createdAt;
        session.user.updatedAt = customToken.updatedAt;
      }
      return session;
    },
  },
});

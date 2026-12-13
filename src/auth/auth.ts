import "server-only";

import bcrypt from "bcryptjs";
import NextAuth from "next-auth";
import { JWT } from "next-auth/jwt";
import Credentials from "next-auth/providers/credentials";
import Github from "next-auth/providers/github";
import Google from "next-auth/providers/google";

import {
  createOAuthUser,
  getUserFromDb,
  getUserFromOauthData,
  linkOAuthAccount,
} from "@/lib/auth/user";
import { normalizeEmail } from "@/lib/email/normalizeEmail";
import { signInSchema } from "@/schema";

import prisma from "~/lib/prisma";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    // Credentials({
    //   credentials: {
    //     email: { label: "Email", type: "email" },
    //     password: { label: "Password", type: "password" },
    //   },
    //   authorize: async (credentials) => {
    //     const parsed = signInSchema.safeParse(credentials);
    //     if (!parsed.success) {
    //       return null;
    //     }

    //     const { email, password } = parsed.data;
    //     const user = await getUserFromDb(email);
    //     const hash =
    //       user?.password ??
    //       "$2b$10$AQZUq3LcV.R3ziCW2c9A0uDKJIkzR7ZHXck2vknsWbcpN3jiw39pC";
    //     const isValid = await bcrypt.compare(password, hash);

    //     if (!user || !user.password || !isValid) return null;

    //     return {
    //       name: user.name,
    //       id: user.id,
    //       email: user.email,
    //       createdAt: user.createdAt,
    //       updatedAt: user.updatedAt,
    //     };
    //   },
    // }),
    Github,
    Google,
  ],

  session: {
    strategy: "jwt",
    maxAge: 604800,
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      const oauthProviders = ["github", "google"];

      if (!account || !oauthProviders.includes(account.provider)) return true;
      if (!user.email) {
        return "/login?error=NoEmailProvided";
      }
      const { provider, providerAccountId } = account;

      if (!providerAccountId) return "/login?error=NoProviderId";

      const existingUser = await getUserFromOauthData(account);

      if (existingUser) {
        const normalized = normalizeEmail(user.email);
        if (existingUser.email !== normalized) {
          await prisma.user.update({
            where: { id: existingUser.id },
            data: { email: normalized },
          });
        }

        return true;
      }

      const byEmail = await getUserFromDb(user.email);

      if (byEmail) {
        if (byEmail.provider && byEmail.provider !== provider) {
          return "/login?error=AccountLinkedToAnotherProvider";
        }

        if (
          byEmail.provider === provider &&
          byEmail.providerAccountId &&
          byEmail.providerAccountId !== providerAccountId
        ) {
          return "/login?error=AccountAlreadyLinked";
        }
        if (byEmail.password) {
          const verified = (profile as { email_verified?: boolean } | undefined)
            ?.email_verified;
          if (verified === false) return "/login?error=EmailNotVerified";

          await prisma.user.update({
            where: { id: byEmail.id },
            data: { password: null },
          });
        }
        await linkOAuthAccount(byEmail.id, provider, providerAccountId);
        return true;
      }

      await createOAuthUser({
        email: normalizeEmail(user.email),
        name: user.name ?? "Пользователь",
        providerAccountId,
        provider,
      });

      return true;
    },
    async jwt({ token, user, account }) {
      const oauthProviders = ["github", "google"];

      if (account && oauthProviders.includes(account.provider) && user?.email) {
        const existingUser = await getUserFromOauthData(account);

        if (!existingUser) return token;

        token.id = existingUser.id;
        token.name = existingUser.name;
        token.createdAt =
          existingUser.createdAt instanceof Date
            ? existingUser.createdAt.toString()
            : existingUser.createdAt;
        token.updatedAt =
          existingUser.updatedAt instanceof Date
            ? existingUser.updatedAt.toString()
            : existingUser.updatedAt;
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

"use server";

import { redirect } from "next/navigation";
import { auth } from "~/src/auth/auth";

export const requireUser = async () => {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }
  return session?.user;
};

import Link from "next/link";
import { connection } from "next/server";

import { common } from "@/content/common";
import { getCurrentUser } from "@/lib/getCurrentUser";

import SignOutButton from "../SignOutButton";
import Divider from "./Divider";

export default async function SessionLinks() {
  await connection();

  const user = await getCurrentUser();

  if (!user.success) {
    return (
      <>
        <Link
          href="/login"
          className="u-btn u-btn--ghost u-btn--sm hidden sm:inline-flex"
        >
          {common.nav.login}
        </Link>
        <Link href="/registration" className="u-btn u-btn--primary u-btn--sm">
          {common.actions.start}
        </Link>
      </>
    );
  }

  return (
    <>
      <Link
        href="/dashboard/clients"
        className="u-btn u-btn--ghost u-btn--sm hidden md:inline-flex"
      >
        {common.nav.clients}
      </Link>
      <Link
        href="/dashboard/notifications"
        className="u-btn u-btn--ghost u-btn--sm hidden lg:inline-flex"
      >
        {common.nav.notifications}
      </Link>

      <Divider />

      <Link href="/dashboard" className="u-btn u-btn--primary u-btn--sm">
        {common.nav.dashboard}
      </Link>

      <SignOutButton />
    </>
  );
}

import Link from "next/link";
import { getCurrentUser } from "@/lib/getCurrentUser";
import SignOutButton from "../SignOutButton";
import Divider from "./Divider";
import { linkClass, primaryLinkClass } from "./styles";

export default async function SessionLinks() {
  const user = await getCurrentUser();

  if (!user.success) {
    return (
      <>
        <Divider />
        <Link href="/login" className={linkClass}>
          Вход
        </Link>
        <Link href="/registration" className={primaryLinkClass}>
          Регистрация
        </Link>
      </>
    );
  }

  return (
    <>
      <Link href="/dashboard" className={linkClass}>
        Дашборд
      </Link>
      <Link href="/dashboard/clients" className={linkClass}>
        Клиенты
      </Link>
      <Divider />
      <SignOutButton />
    </>
  );
}

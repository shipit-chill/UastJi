import type { Metadata } from "next";

import { auth } from "@/content/auth";

import AuthShell from "../components/AuthShell";
import LoginButtons from "./LoginButtons";
import { Logo } from "@/app/components/ui/Logo";

export const metadata: Metadata = {
  title: auth.login.metaTitle,
};

export default function LoginPage() {
  return (
    <AuthShell quote={auth.aside.loginQuote}>
      <Logo />
      <h1>{auth.login.title}</h1>
      <p className="u-lead">{auth.login.lead}</p>
      <LoginButtons />
      {/* <p className="auth-alt">
        {auth.login.altPrefix}{" "}
        <Link href={auth.login.altHref}>{auth.login.altAction}</Link>
      </p> */}
      <p className="auth-legal">{auth.login.legal}</p>
    </AuthShell>
  );
}

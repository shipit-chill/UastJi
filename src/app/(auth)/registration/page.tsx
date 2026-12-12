import type { Metadata } from "next";
import Link from "next/link";

import UniversalForm from "@/app/components/UniversalForm/UniversalForm";
import { auth } from "@/content/auth";

import AuthShell from "../components/AuthShell";
import { registrationAccount } from "./actions";
import { registrationFields } from "./fields";
import { initialRegistrationState } from "./state";

export const metadata: Metadata = {
  title: auth.registration.metaTitle,
};

export default function RegistrationPage() {
  return (
    <AuthShell quote={auth.aside.registrationQuote}>
      <h1>{auth.registration.title}</h1>
      <p className="u-lead">{auth.registration.lead}</p>

      <div className="auth-form__body">
        <UniversalForm
          action={registrationAccount}
          initialState={initialRegistrationState}
          fields={registrationFields}
          submitLabel={auth.registration.submit}
          pendingLabel={auth.registration.pending}
          className="space-y-4"
        />
      </div>

      <p className="auth-alt">
        {auth.registration.altPrefix}{" "}
        <Link href={auth.registration.altHref}>
          {auth.registration.altAction}
        </Link>
      </p>

      <p className="auth-legal">{auth.registration.legal}</p>
    </AuthShell>
  );
}

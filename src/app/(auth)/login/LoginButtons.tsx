"use client";

import { useState, useTransition } from "react";

import Image from "next/image";

import Button from "@/app/components/Button";
import { auth } from "@/content/auth";

import { loginWithGithub, loginWithGoogle } from "./actions";

type Provider = "github" | "google";

const providers = {
  github: {
    label: auth.login.providers.github,
    icon: "/icons/github.svg",
  },
  google: {
    label: auth.login.providers.google,
    icon: "/icons/google.svg",
  },
} as const;

export default function LoginButtons() {
  const [pending, startTransition] = useTransition();
  const [provider, setProvider] = useState<Provider | null>(null);

  const handleLogin = (nextProvider: Provider) => {
    setProvider(nextProvider);
    startTransition(() =>
      nextProvider === "github" ? loginWithGithub() : loginWithGoogle(),
    );
  };

  return (
    <div className="auth-form__body">
      {(["github", "google"] as Provider[]).map((key) => (
        <Button
          key={key}
          type="button"
          variant="secondary"
          size="lg"
          fullWidth
          leftIcon={
            <Image
              src={providers[key].icon}
              alt=""
              width={17}
              height={17}
              unoptimized
            />
          }
          loading={pending && provider === key}
          disabled={pending}
          onClick={() => handleLogin(key)}
        >
          {providers[key].label}
        </Button>
      ))}
    </div>
  );
}

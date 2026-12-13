"use client";
import { type ReactNode, useState } from "react";

import { signOutFunc } from "@/actions/sign-out";
import { common } from "@/content/common";

import Button from "./Button";
import { useErrorNotifications } from "./NotificationProvider";

type SignOutButtonProps = {
  className?: string;
  leftIcon?: ReactNode;
  children?: ReactNode;
};

const SignOutButton = ({
  className,
  leftIcon,
  children,
}: SignOutButtonProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const { showError } = useErrorNotifications();

  const hadleSignOut = async () => {
    setIsLoading(true);
    const { success, error } = await signOutFunc();
    if (!success) {
      showError(error);
    }

    setIsLoading(false);
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      loading={isLoading}
      onClick={hadleSignOut}
      className={className}
      leftIcon={leftIcon}
    >
      {children ?? common.nav.logout}
    </Button>
  );
};

export default SignOutButton;

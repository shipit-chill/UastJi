"use client";
import { useState } from "react";
import { signOutFunc } from "@/actions/sign-out";
import Button from "./Button";
import { useErrorNotifications } from "./NotificationProvider";

const SignOutButton = () => {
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
    <Button loading={isLoading} onClick={hadleSignOut}>
      <span className="m-0 p-0">Выйти</span>
    </Button>
  );
};

export default SignOutButton;

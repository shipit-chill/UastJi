"use client";
import { useEffect, useState, useTransition } from "react";

import Button from "@/app/components/Button";
import { useErrorNotifications } from "@/app/components/NotificationProvider";
import { notifications as notificationsContent } from "@/content/notifications";

import { setEmailNotifications } from "../actions/setEmailNotifications";

const content = notificationsContent.subscribe;

const SubscribeNotificationsBtn = ({ subscribed }: { subscribed: boolean }) => {
  const [subscribe, setSubscribe] = useState<boolean>(subscribed);
  const [isPending, startTransition] = useTransition();

  const { showError } = useErrorNotifications();

  useEffect(() => {
    startTransition(() => {
      setSubscribe(subscribed);
    });
  }, [subscribed]);

  const handleClick = () => {
    const next = !subscribe;
    startTransition(async () => {
      const res = await setEmailNotifications(next);
      if (!res.success) return showError(res.error);
      setSubscribe(res.subscribe);
    });
  };

  return (
    <Button
      variant={subscribe ? "danger" : "primary"}
      fullWidth
      loading={isPending}
      onClick={handleClick}
    >
      {subscribe ? content.unsubscribe : content.subscribe}
    </Button>
  );
};

export default SubscribeNotificationsBtn;

import { Icon } from "@/app/components/ui/Icon";
import { notifications as notificationsContent } from "@/content/notifications";

import getSubscription from "../utils/getSubscription";
import SubscribeNotificationsBtn from "./SubscribeNotificationsBtn";

const content = notificationsContent.subscribe;

const SubscribeData = async () => {
  const sub = await getSubscription();
  if (!sub.success) {
    return null;
  }
  const subscribed = sub.subscribed ?? false;

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[var(--u-radius-md)] bg-[var(--u-color-brand-soft)] text-[var(--u-color-brand)]">
          <Icon name="mail" size={18} />
        </span>

        <div>
          <h2 className="u-h3">{content.title}</h2>
          <p className="mt-1 text-[0.76rem] text-[var(--u-color-subtle)]">
            {content.subtitle}
          </p>
        </div>
      </div>

      <div
        className={
          subscribed
            ? "rounded-[var(--u-radius-md)] border border-[var(--u-color-success-line)] bg-[var(--u-color-success-soft)] px-4 py-3 text-[0.76rem] text-[var(--u-color-success)]"
            : "rounded-[var(--u-radius-md)] border border-[var(--u-color-line)] bg-[var(--u-color-raised)] px-4 py-3 text-[0.76rem] text-[var(--u-color-muted)]"
        }
      >
        {subscribed ? content.active : content.inactive}
      </div>

      <SubscribeNotificationsBtn subscribed={subscribed} />

      <div className="border-t border-[var(--u-color-line-soft)] pt-4">
        <p className="text-[0.72rem] font-semibold text-[var(--u-color-ink-soft)]">
          {content.howTitle}
        </p>
        <ul className="mt-2 space-y-1.5">
          {content.how.map((item) => (
            <li
              key={item}
              className="flex items-start gap-1.5 text-[0.72rem] leading-relaxed text-[var(--u-color-subtle)]"
            >
              <Icon
                name="check"
                size={13}
                className="mt-0.5 shrink-0 text-[var(--u-color-brand)]"
              />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SubscribeData;

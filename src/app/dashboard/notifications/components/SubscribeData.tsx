import SubscribeNotificationsBtn from "./SubscribeNotificationsBtn";
import getSubscription from "../utils/getSubscription";

const SubscribeData = async () => {
  const sub = await getSubscription();
  if (!sub.success) {
    return null;
  }
  const subscribed = sub.subscribed ?? false;

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
        </span>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Email-уведомления
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Напоминания о заканчивающихся абонементах.
          </p>
        </div>
      </div>

      <div
        className={
          subscribed
            ? "rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
            : "rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600"
        }
      >
        {subscribed
          ? "Подписка активна — письма будут приходить на вашу почту и на сайт."
          : "Подписка выключена — вы не получаете письма на почту или на сайт."}
      </div>

      <SubscribeNotificationsBtn subscribed={subscribed} />
    </div>
  );
};

export default SubscribeData;

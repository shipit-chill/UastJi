import meta from "./meta.json";
import notificationsPage from "./notifications.json";
import subscribe from "./subscribe.json";

export const notifications = {
  ...meta,
  ...notificationsPage,
  ...subscribe,
};

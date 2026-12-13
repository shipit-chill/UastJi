import history from "./history.json";
import list from "./list.json";
import meta from "./meta.json";
import notFound from "./notFound.json";
import profile from "./profile.json";

export const clients = {
  ...history,
  ...list,
  ...meta,
  ...notFound,
  ...profile,
};

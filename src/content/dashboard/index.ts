import dashboardPage from "./dashboard.json";
import profile from "./profile.json";
import quick from "./quick.json";
import shell from "./shell.json";

export const dashboard = {
  ...dashboardPage,
  ...profile,
  ...quick,
  ...shell,
};

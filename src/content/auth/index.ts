import aside from "./aside.json";
import login from "./login.json";
import registration from "./registration.json";

export const auth = {
  ...login,
  ...registration,
  ...aside,
};

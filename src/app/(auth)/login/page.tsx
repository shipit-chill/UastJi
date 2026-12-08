import type { Metadata } from "next";

import LoginButtons from "./LoginButtons";

export const metadata: Metadata = {
  title: "Вход",
};

export default function LoginPage() {
  return <LoginButtons />;
}

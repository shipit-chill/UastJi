import { Resend } from "resend";
import { Transport } from "./notifications";

const resend = new Resend(process.env.RESEND_API_KEY);

export const emailTransport: Transport = {
  async send(n, user) {
    const { error } = await resend.emails.send({
      from: "onboarding@resend.dev", // пока нет домена
      to: "frajz7177@gmail.com",
      subject: "Абонемент заканчивается",
      text: n.text,
    });
    if (error) throw new Error(error.message);
  },
};

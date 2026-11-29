import { sendPending } from "~/services/notifications";

const boom = {
  async send() {
    throw new Error("boom");
  },
};

console.log(await sendPending(3, boom));

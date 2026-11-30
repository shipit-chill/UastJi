import { getCurrentUser } from "@/lib/getCurrentUser";
import prisma from "~/lib/prisma";

const getSubscription = async () => {
const user = await getCurrentUser();
if (!user.success) return { success: false, error: user.error, subscribed: null };

const row = await prisma.user.findUnique({
  where: { id: user.data.id },
  select: { emailNotifications: true },
});
return { success: true, subscribed: row?.emailNotifications ?? false, error: null };
}

export default getSubscription

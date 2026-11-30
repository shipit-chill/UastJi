-- DropForeignKey
ALTER TABLE "push_subscription" DROP CONSTRAINT "push_subscription_userId_fkey";

-- AlterTable
ALTER TABLE "user" DROP COLUMN "pushNotifications";

-- DropTable
DROP TABLE "push_subscription";

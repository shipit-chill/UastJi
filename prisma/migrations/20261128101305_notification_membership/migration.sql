-- AlterTable
ALTER TABLE "Notification" ADD COLUMN     "membershipId" TEXT;

-- CreateIndex
CREATE INDEX "Notification_membershipId_idx" ON "Notification"("membershipId");

-- AddForeignKey
ALTER TABLE "Notification" ADD CONSTRAINT "Notification_membershipId_fkey" FOREIGN KEY ("membershipId") REFERENCES "membership"("id") ON DELETE SET NULL ON UPDATE CASCADE;

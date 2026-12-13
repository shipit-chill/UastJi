/*
  Warnings:

  - A unique constraint covering the columns `[providerAccountId,provider]` on the table `user` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "user" ADD COLUMN     "provider" TEXT,
ADD COLUMN     "providerAccountId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "user_providerAccountId_provider_key" ON "user"("providerAccountId", "provider");

/*
  Warnings:

  - You are about to drop the column `role` on the `admin_users` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "admin_users" DROP COLUMN "role";

-- DropEnum
DROP TYPE "admin_role";

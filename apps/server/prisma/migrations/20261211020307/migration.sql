/*
  Warnings:

  - The values [IOS,ANDROID] on the enum `Device` will be removed. If these variants are still used in the database, this will fail.
  - The `role` column on the `users` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Made the column `password` on table `users` required. This step will fail if there are existing NULL values in that column.

*/
-- CreateEnum
CREATE TYPE "Role" AS ENUM ('user', 'admin');

-- AlterEnum
BEGIN;
CREATE TYPE "Device_new" AS ENUM ('ios', 'android');
ALTER TABLE "tokens" ALTER COLUMN "device" TYPE "Device_new" USING ("device"::text::"Device_new");
ALTER TYPE "Device" RENAME TO "Device_old";
ALTER TYPE "Device_new" RENAME TO "Device";
DROP TYPE "public"."Device_old";
COMMIT;

-- AlterTable
ALTER TABLE "users" ALTER COLUMN "password" SET NOT NULL,
DROP COLUMN "role",
ADD COLUMN     "role" "Role" DEFAULT 'user';

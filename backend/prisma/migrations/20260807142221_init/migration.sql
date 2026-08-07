-- CreateEnum
CREATE TYPE "Category" AS ENUM ('LOCKER_MALFUNCTION', 'ACCESS_REQUEST', 'BILLING', 'SECURITY_CONCERN', 'APP_BUG', 'GENERAL_INQUIRY', 'COMPLAINT');

-- CreateEnum
CREATE TYPE "Priority" AS ENUM ('URGENT', 'HIGH', 'MEDIUM', 'LOW');

-- CreateEnum
CREATE TYPE "Status" AS ENUM ('PENDING', 'CLASSIFIED', 'CLASSIFICATION_FAILED', 'RESOLVED');

-- CreateTable
CREATE TABLE "Ticket" (
    "id" TEXT NOT NULL,
    "emailId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "category" "Category",
    "priority" "Priority",
    "status" "Status" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Ticket_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Ticket_emailId_key" ON "Ticket"("emailId");

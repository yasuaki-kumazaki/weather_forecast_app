-- CreateTable
CREATE TABLE "PostalRegion" (
    "id" TEXT NOT NULL,
    "providerUuid" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PostalRegion_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PostalRegion_providerUuid_key" ON "PostalRegion"("providerUuid");

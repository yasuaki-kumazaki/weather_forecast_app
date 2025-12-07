-- CreateTable
CREATE TABLE "AdminRegion" (
    "id" TEXT NOT NULL,
    "providerUuid" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "urlPart" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AdminRegion_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AdminRegion_providerUuid_key" ON "AdminRegion"("providerUuid");

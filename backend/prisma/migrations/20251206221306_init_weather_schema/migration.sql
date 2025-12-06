-- CreateEnum
CREATE TYPE "ParameterCategory" AS ENUM ('TEMPERATURE', 'WIND', 'PRECIPITATION', 'CLOUDS', 'VISIBILITY', 'PRESSURE', 'RADIATION', 'WEATHER_CODE', 'OTHER');

-- CreateTable
CREATE TABLE "WeatherParameter" (
    "id" TEXT NOT NULL,
    "metricKey" TEXT NOT NULL,
    "providerTag" TEXT NOT NULL,
    "unit" TEXT,
    "description" TEXT NOT NULL,
    "category" "ParameterCategory" NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WeatherParameter_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "WeatherParameter_metricKey_key" ON "WeatherParameter"("metricKey");

-- CreateIndex
CREATE UNIQUE INDEX "WeatherParameter_providerTag_key" ON "WeatherParameter"("providerTag");

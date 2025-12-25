/*
  Warnings:

  - A unique constraint covering the columns `[metricKey,regionLevel]` on the table `WeatherParameter` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `regionLevel` to the `WeatherParameter` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "RegionLevel" AS ENUM ('GPS', 'POSTAL', 'ADMIN');

-- DropIndex
DROP INDEX "WeatherParameter_metricKey_key";

-- AlterTable
ALTER TABLE "WeatherParameter" ADD COLUMN     "regionLevel" "RegionLevel" NOT NULL;

-- CreateIndex
CREATE INDEX "WeatherParameter_metricKey_regionLevel_idx" ON "WeatherParameter"("metricKey", "regionLevel");

-- CreateIndex
CREATE UNIQUE INDEX "WeatherParameter_metricKey_regionLevel_key" ON "WeatherParameter"("metricKey", "regionLevel");

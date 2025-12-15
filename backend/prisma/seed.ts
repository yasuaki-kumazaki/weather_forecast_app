import prisma from "../config/prisma";
import { seedWeatherParameters } from "./seeds/01_weatherParameters.seed";
import { seedAdminRegions } from "./seeds/02_adminRegions.seed";
import { seedPostalRegions } from "./seeds/03_postalRegions.seed";

async function main(): Promise<void> {
  console.log("Starting database seeding...");

  await seedWeatherParameters(prisma);
  await seedAdminRegions(prisma);
  await seedPostalRegions(prisma);

  console.log("Seeding finished!");
}

main()
  .catch((e) => {
    console.error("Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

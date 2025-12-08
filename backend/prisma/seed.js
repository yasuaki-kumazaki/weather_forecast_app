import prisma from "../config/prisma.js";

import { seedWeatherParameters } from "./seeds/01_weatherParameters.seed.js";
import { seedAdminRegions } from "./seeds/02_adminRegions.seed.js";
import { seedPostalRegions } from "./seeds/03_postalRegions.seed.js";

async function main() {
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

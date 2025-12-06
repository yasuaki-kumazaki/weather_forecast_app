import prisma from "../config/prisma.js";

import { seedWeatherParameters } from "./seeds/01_weatherParameters.seed.js";

async function main() {
  console.log("Starting database seeding...");
  await seedWeatherParameters(prisma);
  //   await seedPostalRegions(prisma);
  //   await seedAdminRegions(prisma);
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

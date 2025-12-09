import type { PrismaClient } from "@prisma/client";
import postalRegions from "../data/postalRegions";

export async function seedPostalRegions(prisma: PrismaClient): Promise<void> {
  console.log("Seeding postal regions...");
  await prisma.postalRegion.deleteMany();
  await prisma.postalRegion.createMany({
    data: postalRegions,
    skipDuplicates: true,
  });

  console.log(`Inserted ${postalRegions.length} postal regions`);
}

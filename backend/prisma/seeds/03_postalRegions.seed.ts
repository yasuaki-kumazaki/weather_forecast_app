import type { PostalRegion, PrismaClient } from "@prisma/client";
import postalRegions from "../data/postalRegions";

export async function seedPostalRegions(prisma: PrismaClient): Promise<void> {
  console.log("Seeding postal regions...");

  for (const item of postalRegions) {
    await prisma.postalRegion.upsert({
      where: {
        providerUuid: item.providerUuid,
      },
      update: {
        name: item.name,
      },
      create: item as PostalRegion,
    });
  }

  console.log(
    `✅ Successfully upserted ${postalRegions.length} postal regions.`
  );
}

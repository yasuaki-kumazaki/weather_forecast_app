import type { AdminRegion, PrismaClient } from "@prisma/client";
import adminRegions from "../data/adminRegions";

export async function seedAdminRegions(prisma: PrismaClient): Promise<void> {
  console.log("Seeding admin regions...");

  for (const item of adminRegions) {
    await prisma.adminRegion.upsert({
      where: {
        providerUuid: item.providerUuid,
      },
      update: {
        name: item.name,
        urlPart: item.urlPart,
      },
      create: item as AdminRegion,
    });
  }

  console.log(`✅ Successfully upserted ${adminRegions.length} admin regions.`);
}

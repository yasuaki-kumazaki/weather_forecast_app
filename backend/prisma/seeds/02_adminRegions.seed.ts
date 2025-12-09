import type { PrismaClient } from "@prisma/client";
import adminRegions from "../data/adminRegions";

export async function seedAdminRegions(prisma: PrismaClient): Promise<void> {
  console.log("Seeding admin regions...");
  await prisma.adminRegion.deleteMany();
  await prisma.adminRegion.createMany({
    data: adminRegions,
    skipDuplicates: true,
  });

  console.log(`Inserted ${adminRegions.length} admin regions`);
}

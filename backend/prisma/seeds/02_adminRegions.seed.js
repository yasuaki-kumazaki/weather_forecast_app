import adminRegions from "../data/adminRegions.js";

export async function seedAdminRegions(prisma) {
  console.log("Seeding admin region metadata...");
  await prisma.adminRegion.deleteMany();
  await prisma.adminRegion.createMany({
    data: adminRegions,
    skipDuplicates: true,
  });
  console.log(`Inserted ${adminRegions.length} admin regions`);
}

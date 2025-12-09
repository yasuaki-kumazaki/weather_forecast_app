import postalRegions from "../data/postalRegions.js";

export async function seedPostalRegions(prisma) {
  console.log("Seeding postal region metadata...");
  await prisma.postalRegion.deleteMany();
  await prisma.postalRegion.createMany({
    data: postalRegions,
    skipDuplicates: true,
  });
  console.log(`Inserted ${postalRegions.length} postal regions`);
}

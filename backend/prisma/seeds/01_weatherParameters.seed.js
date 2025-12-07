import weatherParameters from "../data/weatherParameters.js";

export async function seedWeatherParameters(prisma) {
  console.log("Seeding weather parameters...");
  await prisma.weatherParameter.deleteMany();
  await prisma.weatherParameter.createMany({
    data: weatherParameters,
    skipDuplicates: true,
  });
  console.log(`Inserted ${weatherParameters.length} weather parameters`);
}

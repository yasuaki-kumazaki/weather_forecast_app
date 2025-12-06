import parameterData from "./weatherParameterData.js";

export async function seedWeatherParameters(prisma) {
  console.log("Seeding weather parameters...");
  await prisma.weatherParameter.deleteMany();
  await prisma.weatherParameter.createMany({
    data: parameterData,
    skipDuplicates: true,
  });
  console.log(`Inserted ${parameterData.length} weather parameters`);
}

import type { PrismaClient } from "@prisma/client";
import weatherParameters from "../data/weatherParameters";

export async function seedWeatherParameters(
  prisma: PrismaClient
): Promise<void> {
  console.log("Seeding weather parameters...");
  await prisma.weatherParameter.deleteMany();
  await prisma.weatherParameter.createMany({
    data: weatherParameters as any[],
    skipDuplicates: true,
  });

  console.log(
    `Inserted ${(weatherParameters as any[]).length} weather parameters`
  );
}

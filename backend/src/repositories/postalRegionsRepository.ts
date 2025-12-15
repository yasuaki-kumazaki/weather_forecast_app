import { PostalRegion, PrismaClient } from "@prisma/client";

export interface PostalRegionRepository {
  findById(id: string): Promise<PostalRegion | null>;
  findByProviderUuid(providerUuid: string): Promise<PostalRegion | null>;
  findByName(name: string): Promise<PostalRegion | null>;
  searchByName(term: string, limit?: number): Promise<PostalRegion[]>;
  findAll(): Promise<PostalRegion[]>;
}

export class PrismaPostalRegionRepository implements PostalRegionRepository {
  private prisma: PrismaClient;

  constructor(prismaClient: PrismaClient) {
    this.prisma = prismaClient;
  }

  async findById(id: string): Promise<PostalRegion | null> {
    return this.prisma.postalRegion.findUnique({
      where: { id },
    });
  }

  async findByProviderUuid(providerUuid: string): Promise<PostalRegion | null> {
    return this.prisma.postalRegion.findUnique({
      where: { providerUuid },
    });
  }

  async findByName(name: string): Promise<PostalRegion | null> {
    return this.prisma.postalRegion.findFirst({
      where: { name },
    });
  }

  async searchByName(term: string, limit = 20): Promise<PostalRegion[]> {
    if (!term.trim()) return [];
    return this.prisma.postalRegion.findMany({
      where: {
        name: {
          contains: term,
          mode: "insensitive",
        },
      },
      orderBy: { name: "asc" },
      take: limit,
    });
  }

  async findAll(): Promise<PostalRegion[]> {
    return this.prisma.postalRegion.findMany({
      orderBy: { name: "asc" },
    });
  }
}

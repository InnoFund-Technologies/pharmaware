import prisma from "@server/lib/prisma";
import { PrismaClient } from '@prisma/client';

// Define the seeder function type
type SeederFunction = (prisma: PrismaClient) => Promise<void>;

export class Seeder {
  private readonly seeders: Map<string, SeederFunction>;

  constructor() {
    this.seeders = new Map();
  }

  // Register a new seeder function
  register(name: string, seederFn: SeederFunction) {
    this.seeders.set(name, seederFn);
    return this;
  }

  // Run a specific seeder by name
  async run(name: string, options: { clean?: boolean } = {}) {
    const seeder = this.seeders.get(name);
    if (!seeder) {
      throw new Error(`Seeder '${name}' not found`);
    }

    try {
      console.log(`Running seeder: ${name}`);
      if (options.clean) {
        await this.cleanTable(name);
      }
      await seeder(prisma);
      console.log(`Seeder ${name} completed successfully`);
    } catch (error) {
      console.error(`Error running seeder ${name}:`, error);
      throw error;
    }
  }

  // Run all registered seeders
  async runAll(options: { clean?: boolean } = {}) {
    for (const [name] of this.seeders) {
      await this.run(name, options);
    }
  }

  // Clean a specific table before seeding
  private async cleanTable(name: string) {
    const model = name.charAt(0).toUpperCase() + name.slice(1);
    if (prisma[name.toLowerCase() as keyof PrismaClient]) {
      const table = prisma[name.toLowerCase() as keyof PrismaClient];
      if ('deleteMany' in table) {
        await (table as any).deleteMany();
        console.log(`Cleaned ${model} table`);
      }
    }
  }

  // Clean all tables
  async cleanAll() {
    for (const [name] of this.seeders) {
      await this.cleanTable(name);
    }
  }

  // Get list of registered seeders
  getRegisteredSeeders(): string[] {
    return Array.from(this.seeders.keys());
  }
}
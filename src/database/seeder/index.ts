import prisma from "@server/lib/prisma";
import {PrismaClient} from '@prisma/client';
import chalk from 'chalk';
import path from "path";
import webpackPaths from "@root/webpack.paths";

// Define the seeder function type
type SeederFunction = () => Promise<void>;

// Logging utility
const logger = {
  info: (message: string) => console.log(chalk.blue('ℹ️ ') + message),
  success: (message: string) => console.log(chalk.green('✔ ') + message),
  warning: (message: string) => console.log(chalk.yellow('⚠ ') + message),
  error: (message: string) => console.log(chalk.red('✖ ') + message),
  title: (message: string) => console.log('\n' + chalk.cyan.bold('▶ ' + message + '\n')),
  separator: () => console.log(chalk.gray('──────────────────────────────────')),
};

export class Seeder {
  private readonly seeders: Map<string, { seederFn: SeederFunction, dependsOn: string[] }>;

  constructor() {
    this.seeders = new Map();
    logger.title('Database Seeder Initialized');
  }

  // Register a new seeder function with optional dependencies
  register(name: string, seederFn: SeederFunction, options?: { dependsOn?: string[] }) {
    const dependencies = options?.dependsOn || [];
    this.seeders.set(name, {seederFn, dependsOn: dependencies});
    logger.info(`Registered seeder: ${chalk.cyan(name)} ${dependencies.length > 0 ? `(depends on: ${dependencies.join(', ')})` : ''}`);
    return this;
  }

  // Run a specific seeder by name with dependencies
  async run(name: string, options: { clean?: boolean } = {}) {
    if (!this.seeders.has(name)) {
      logger.error(`Seeder '${chalk.bold(name)}' not found`);
      throw new Error(`Seeder '${name}' not found`);
    }

    const executionOrder = this.getExecutionOrder([name]);

    try {
      logger.title(`Running Seeder and Dependencies: ${chalk.cyan.bold(name)}`);
      const startTime = Date.now();

      for (const seederName of executionOrder) {
        await this.runSeeder(seederName as keyof PrismaClient, options);
      }

      const duration = Date.now() - startTime;
      logger.success(
        `Seeder ${chalk.cyan.bold(name)} and dependencies completed successfully ` +
        chalk.gray(`(${duration}ms)`)
      );
    } catch (error) {
      logger.error(`Failed to run seeder ${chalk.bold(name)} and dependencies`);
      throw error;
    }
  }

  // Run all registered seeders with optional filtering
  async runAll(options: { clean?: boolean, omit?: string[] } = {}) {
    logger.title('Running All Seeders');
    const startTime = Date.now();

    const targets = Array.from(this.seeders.keys())
      .filter(name => !options.omit?.includes(name));
    const executionOrder = this.getExecutionOrder(targets);

    try {
      for (const seederName of executionOrder) {
        await this.runSeeder(seederName as keyof PrismaClient, {clean: options.clean});
      }

      const duration = Date.now() - startTime;
      logger.success(
        `All seeders completed successfully ` +
        chalk.gray(`(${duration}ms)`)
      );
    } catch (error) {
      logger.error(`Failed to run all seeders`);
      throw error;
    }
  }

  async reset() {
    try {
      logger.title('Resetting Database');

      // Drop and recreate schema
      await prisma.$executeRaw`DROP SCHEMA public CASCADE;`;
      await prisma.$executeRaw`CREATE SCHEMA public;`;
      logger.success('Database cleaned successfully');

      // logger.title('Applying Migrations');


    } catch (error) {
      logger.error('Error occurred during reset');
      console.error(error);
      throw error;
    } finally {
      await prisma.$disconnect();
    }
  }

  // Clean all tables
  async cleanAll() {
    logger.title('Cleaning All Tables');
    const executionOrder = this.getExecutionOrder(Array.from(this.seeders.keys())).reverse();

    for (const name of executionOrder) {
      await this.cleanTable(name as keyof PrismaClient);
    }
    logger.success('All tables cleaned successfully');
    logger.separator();
  }

  // Private method to run individual seeder
  private async runSeeder(name: keyof PrismaClient, options: { clean?: boolean } = {}) {
    const seeder = this.seeders.get(name as string);
    if (!seeder) return;

    try {
      logger.title(`Running Seeder: ${chalk.cyan.bold(name)}`);

      if (options.clean) {
        await this.cleanTable(name);
      }

      const startTime = Date.now();
      await seeder.seederFn();
      const duration = Date.now() - startTime;

      logger.success(
        `Seeder ${chalk.cyan.bold(name)} completed successfully ` +
        chalk.gray(`(${duration}ms)`)
      );
      logger.separator();
    } catch (error) {
      logger.error(`Failed to run seeder ${chalk.bold(name)}`);
      console.error(chalk.red(error));
      throw error;
    }
  }

  // Get execution order considering dependencies
  private getExecutionOrder(targets: string[]): string[] {
    const order: string[] = [];
    const visited = new Set<string>();
    const visiting = new Set<string>();

    const visit = (name: string) => {
      if (visited.has(name)) return;
      if (visiting.has(name)) {
        throw new Error(`Circular dependency detected in seeder '${name}'`);
      }

      visiting.add(name);
      const seeder = this.seeders.get(name);
      if (!seeder) {
        throw new Error(`Seeder '${name}' not found`);
      }

      seeder.dependsOn.forEach(dep => visit(dep));
      visiting.delete(name);
      visited.add(name);
      order.push(name);
    };

    targets.forEach(target => visit(target));
    return order;
  }

  // Clean a specific table
  private async cleanTable(name: keyof PrismaClient) {
    const model = prisma[name]
    if (model) {
      if ('deleteMany' in model) {
        logger.warning(`Cleaning ${chalk.yellow.bold(name)} table...`);
        await (model as any).deleteMany();
        logger.success(`Cleaned ${chalk.yellow.bold(name)} table`);
      }
    }
  }

  // Get list of registered seeders
  getRegisteredSeeders(): string[] {
    return Array.from(this.seeders.keys());
  }
}
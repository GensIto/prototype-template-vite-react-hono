import { inject, injectable } from "tsyringe";
import { Hello } from "@/worker/domain/entities/hello";
import { PersonName } from "@/worker/domain/value/personName";
import type { IHelloRepository } from "@/worker/domain/repositories/IHelloRepository";
import {
  DatabaseProviderToken,
  type DatabaseProvider,
} from "@/worker/config/db";
import { helloTable } from "@/worker/infrastructure/db/hello";

@injectable()
export class HelloRepository implements IHelloRepository {
  constructor(
    @inject(DatabaseProviderToken) private readonly db: DatabaseProvider
  ) {}

  async create(name: string): Promise<Hello> {
    try {
      const [row] = await this.db
        .insert(helloTable)
        .values({ name })
        .returning();
      if (!row) {
        throw new Error("Failed to create hello");
      }
      return new Hello(
        row.id,
        new PersonName(row.name),
        new Date(row.createdAt * 1000),
        new Date(row.updatedAt * 1000)
      );
    } catch (error) {
      console.error(error);
      throw new Error("Failed to create hello");
    }
  }
}

import { PersonName } from "@/worker/domain/value/personName";

export class Hello {
  constructor(
    public readonly id: number,
    public readonly name: PersonName,
    public readonly createdAt: Date,
    public readonly updatedAt: Date
  ) {}

  static create(name: string): Omit<Hello, "id" | "createdAt" | "updatedAt"> {
    return {
      name: new PersonName(name),
    };
  }
}

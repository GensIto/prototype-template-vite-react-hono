import { Hello } from "@/worker/domain/entities/hello";

export interface IHelloRepository {
  create(name: string): Promise<Hello>;
}

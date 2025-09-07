import { Hello } from "@/worker/domain/entities/hello";

export interface IHelloUsecase {
  execute(name: string): Promise<Hello>;
}

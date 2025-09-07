import { inject, injectable } from "tsyringe";
import type { IHelloRepository } from "../domain/repositories/IHelloRepository";
import type { IHelloUsecase } from "../domain/usecase/IHelloUsecase";
import { Hello } from "@/worker/domain/entities/hello";

@injectable()
export class HelloUsecase implements IHelloUsecase {
  constructor(
    @inject("IHelloRepository")
    private readonly helloRepository: IHelloRepository
  ) {}

  async execute(name: string): Promise<Hello> {
    const hello = await this.helloRepository.create(name);
    return hello;
  }
}

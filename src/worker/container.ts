import {
  DatabaseProvider,
  DatabaseProviderToken,
  db,
} from "@/worker/config/db";
import { IHelloRepository } from "@/worker/domain/repositories/IHelloRepository";
import { IHelloUsecase } from "@/worker/domain/usecase/IHelloUsecase";
import { HelloRepository } from "@/worker/infrastructure/hello/repository";
import { HelloUsecase } from "@/worker/usecase/hello";
import { container } from "tsyringe";

container.register<DatabaseProvider>(DatabaseProviderToken, { useValue: db });
container.register<IHelloRepository>("IHelloRepository", {
  useClass: HelloRepository,
});
container.register<IHelloUsecase>("IHelloUsecase", { useClass: HelloUsecase });

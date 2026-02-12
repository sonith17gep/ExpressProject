import "reflect-metadata";
import { Container } from "inversify";
import { TYPES } from "./types";
import { iseriesRepo, seriesRepo } from "./repository/seriesRepo";
import { iseriesService, seriesService } from "./services/seriesService";
import { seriesController } from "./controller/seriesController";

const container = new Container({ defaultScope:"Singleton" });

// Bind interfaces to implementations
container.bind<iseriesRepo>(TYPES.seriesRepo).to(seriesRepo);
container.bind<iseriesService>(TYPES.seriesService).to(seriesService);
container.bind<seriesController>(TYPES.seriesController).to(seriesController);

export { container };

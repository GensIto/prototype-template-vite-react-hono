import "reflect-metadata";
import "./container";

import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { container } from "tsyringe";
import { HelloController } from "@/worker/controllers/hello";

const app = new Hono<{ Bindings: Env }>().basePath("/api");
app.use("*", cors({ origin: "*" }));
app.use(logger());

const helloRoutes = container.resolve(HelloController).routes();

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const route = app.route("/hello", helloRoutes);

export default app;
export type AppType = typeof route;

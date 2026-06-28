import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { errorHandler } from "./plugins/error-handler";
import { logger } from "./plugins/logger";

const app = new Elysia()
  .use(cors())
  .use(errorHandler)
  .use(logger)
  .get("/", () => "Hello Elysia")
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);

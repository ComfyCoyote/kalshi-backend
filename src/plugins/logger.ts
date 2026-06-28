import { Elysia } from "elysia";

/**
 * Simple request logger using Elysia's lifecycle hooks.
 * `derive` attaches a start time; `onAfterResponse` logs duration.
 */
export const logger = new Elysia({ name: "logger" })
  .derive(() => ({ startTime: Date.now() }))
  .onAfterResponse(({ request, startTime, set }) => {
    const duration = Date.now() - startTime;
    console.log(`${request.method} ${request.url} ${set.status} - ${duration}ms`);
  });

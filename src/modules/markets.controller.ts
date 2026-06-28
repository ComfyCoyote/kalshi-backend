import { Elysia, NotFoundError } from "elysia";
import { marketsService } from "./markets.service";
import { marketParams } from "./markets.model";

/**
 * Controller: the only layer that knows about HTTP. Translates
 * requests into service calls and service errors into responses.
 * Note this is its own Elysia instance — composable via `.use()`.
 */
export const markets = new Elysia({ prefix: "/markets", tags: ["Markets"] })
  .get("/markets", () => marketsService.findAll())
  .get(
    "/markets/:id",
    async ({ params }) => {
      try {
        return await marketsService.findById(params.id);
      } catch {
        throw new NotFoundError();
      }
    },
    { params: marketParams }
  )

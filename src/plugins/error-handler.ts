import { Elysia } from "elysia";

/**
 * Centralized error handling so individual controllers don't
 * need try/catch blocks for the common cases.
 */
export const errorHandler = new Elysia({ name: "error-handler" }).onError(
  ({ code, error, set }) => {
    switch (code) {
      case "VALIDATION":
        set.status = 400;
        return { error: "Validation failed", details: error.message };

      case "NOT_FOUND":
        set.status = 404;
        return { error: "Resource not found" };

      default:
        console.error(error);
        set.status = 500;
        return { error: "Internal server error" };
    }
  }
);

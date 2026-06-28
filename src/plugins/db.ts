import { Elysia } from "elysia";
import { db } from "../db/index";

/**
 * Decorates `db` onto context so any module can `.use(dbPlugin)`
 * instead of importing the singleton directly. Keeps modules
 * testable (swap the decorator in tests) and avoids import sprawl.
 */
export const dbPlugin = new Elysia({ name: "db" }).decorate("db", db);

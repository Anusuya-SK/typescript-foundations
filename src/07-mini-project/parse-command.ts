// ============================================================
// STEP 4: parseCommand
// Input from outside (a file, the terminal, a network call) is
// UNTRUSTED. Its type is unknown, so we check it before using it.
// Narrowing and type guards (Parts 1, 3 and 6) do the work.
// ============================================================
import { CATEGORIES } from "./types";
import type { Category } from "./types";

// ============================================================
// 1. The commands the program understands (a discriminated union)
// Each one has a "kind", so a check on kind narrows to one shape.
// ============================================================
export interface AddCommand {
  kind: "add";
  name: string;
  qty: number;
  category: Category;
  price?: number;
}
export interface ListCommand {
  kind: "list";
}
export interface LowStockCommand {
  kind: "low-stock";
  threshold: number;
}
export interface RemoveCommand {
  kind: "remove";
  id: number;
}
export interface TotalCommand {
  kind: "total";
}

export type Command =
  | AddCommand
  | ListCommand
  | LowStockCommand
  | RemoveCommand
  | TotalCommand;

// ============================================================
// 2. The result: either a valid command or an error message
// The "ok" property is the discriminant: check it, and TypeScript
// knows whether you have a command or an error.
// ============================================================
export type ParseResult =
  | { ok: true; command: Command }
  | { ok: false; error: string };

const ok = (command: Command): ParseResult => ({ ok: true, command });
const fail = (error: string): ParseResult => ({ ok: false, error });

// ============================================================
// 3. Small type guards (each one does a REAL runtime check)
// ============================================================
const isRecord = (x: unknown): x is Record<string, unknown> =>
  typeof x === "object" && x !== null && !Array.isArray(x);

// a whole number, 0 or more
const isCount = (x: unknown): x is number =>
  typeof x === "number" && Number.isInteger(x) && x >= 0;

// CATEGORIES is a readonly tuple of literals; includes() wants a plain
// string[], so we widen it with as. Safe here, we only read from it.
const isCategory = (x: unknown): x is Category =>
  typeof x === "string" && (CATEGORIES as readonly string[]).includes(x);

// ============================================================
// 4. parseCommand: unknown in, ParseResult out
// ============================================================
export const parseCommand = (input: unknown): ParseResult => {
  if (!isRecord(input)) {
    return fail("Command must be an object");
  }

  const { kind } = input; // unknown

  switch (kind) {
    case "list":
      return ok({ kind: "list" });

    case "total":
      return ok({ kind: "total" });

    case "low-stock": {
      const { threshold } = input;
      if (!isCount(threshold)) {
        return fail("low-stock needs threshold (a whole number, 0 or more)");
      }
      return ok({ kind: "low-stock", threshold });
    }

    case "remove": {
      const { id } = input;
      if (!isCount(id)) {
        return fail("remove needs id (a whole number, 0 or more)");
      }
      return ok({ kind: "remove", id });
    }

    case "add": {
      const { name, qty, category, price } = input;

      if (typeof name !== "string" || name.trim() === "") {
        return fail("add needs a name (a non-empty string)");
      }
      if (!isCount(qty)) {
        return fail("add needs qty (a whole number, 0 or more)");
      }
      if (!isCategory(category)) {
        return fail(`add needs a category: ${CATEGORIES.join(", ")}`);
      }
      if (
        price !== undefined &&
        (typeof price !== "number" || !Number.isFinite(price) || price < 0)
      ) {
        return fail("price must be a number, 0 or more");
      }

      return ok({
        kind: "add",
        name: name.trim(),
        qty,
        category,
        ...(price !== undefined ? { price } : {}),
      });
    }

    default:
      return fail(`Unknown command: ${JSON.stringify(kind)}`);
  }
};

// Order of events (for { kind: "remove", id: 3 })
// The slip arrives as unknown
// isRecord checks it's a real object. Yes.
// Read kind: "remove"
// switch jumps to the "remove" case
// Read id: 3
// isCount(3): whole number, 0 or more. Yes.
// Return ok({ kind: "remove", id: 3 })
// The caller checks result.ok, and TypeScript knows result.command exists

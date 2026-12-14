// ============================================================
// STEP 5: save and load items in a JSON file
// Reading a file gives you text from OUTSIDE the program, so the
// result is validated before it is trusted (the same idea as
// parseCommand). Both functions return a Promise (Part 6).
// ============================================================
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { CATEGORIES } from "./types";
import type { Item } from "./types";

// ============================================================
// 1. saveItems: write the list to a file as JSON
// ============================================================
export const saveItems = async (path: string, items: Item[]): Promise<void> => {
  await mkdir(dirname(path), { recursive: true }); // create the folder if needed
  await writeFile(path, JSON.stringify(items, null, 2), "utf8"); // The 2 means "indent with 2 spaces so a human can read it." The null is a placeholder for an option you're not using."utf8" says which alphabet to write the text in
};

// ============================================================
// 2. isItem: a type guard that really checks the shape
// ============================================================
const isItem = (x: unknown): x is Item =>
  typeof x === "object" &&
  x !== null &&
  "id" in x &&
  typeof x.id === "number" &&
  "name" in x &&
  typeof x.name === "string" &&
  "qty" in x &&
  typeof x.qty === "number" &&
  "category" in x &&
  typeof x.category === "string" &&
  (CATEGORIES as readonly string[]).includes(x.category) &&
  (!("price" in x) || x.price === undefined || typeof x.price === "number");

// ============================================================
// 3. loadItems: read the file, parse it, validate it
// - file does not exist yet  -> an empty list (not an error)
// - text is not valid JSON   -> JSON.parse throws a SyntaxError
// - JSON is the wrong shape  -> we throw our own error
// ============================================================
export const loadItems = async (path: string): Promise<Item[]> => {
  let text: string;
  try {
    text = await readFile(path, "utf8");
  } catch (err) {
    // err is unknown, so narrow it before reading err.code
    if (err instanceof Error && "code" in err && err.code === "ENOENT") {
      return [];
    }
    throw err; // any other problem is a real error
  }

  const data: unknown = JSON.parse(text);

  if (!Array.isArray(data) || !data.every(isItem)) {
    throw new Error(`File ${path} does not contain a list of items`);
  }
  return data; // narrowed to Item[] by the checks above
};

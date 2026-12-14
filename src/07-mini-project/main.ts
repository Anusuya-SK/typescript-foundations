// ============================================================
// 07-mini-project: Inventory Manager
// A small program that tracks shop stock: items, quantity,
// category and price. Logic only, no UI. Built in steps.
// ============================================================

// ============================================================
// main.ts: try the logic here with console.log (no UI)
// Run: npx tsx src/07-mini-project/main.ts
// ============================================================
import { CATEGORIES } from "./types";
import { Category, Item, NewItem } from "./types";
import { createRepository } from "./repository";
import { lowStock, totalValue, groupByCategory } from "./inventory";
import { parseCommand } from "./parse-command";
import type { Command, ParseResult } from "./parse-command";
import { writeFile } from "node:fs/promises";
import { loadItems, saveItems } from "./storage";

// ============================================================
// STEP 1: using the types
// ============================================================
const pen: Item = { id: 1, name: "Pen", qty: 10, category: "tools", price: 5 };
const apple: Item = { id: 2, name: "Apple", qty: 3, category: "food" };

console.log(pen); // { id: 1, name: 'Pen', qty: 10, category: 'tools', price: 5 }
console.log(apple.price); // undefined (price is optional)
console.log(CATEGORIES); // [ 'tools', 'food', 'electronics' ]

const draft: NewItem = {
  name: "Cable",
  qty: 7,
  category: "electronics",
  price: 120,
};
console.log(draft); // { name: 'Cable', qty: 7, category: 'electronics', price: 120 }

const cat: Category = "food";
console.log(cat); // food

// ============================================================
// STEP 2: using the repository
// ============================================================
const repo = createRepository<Item>();

repo.add(pen);
repo.add(apple);
repo.add({ id: 3, ...draft }); // a NewItem plus an id is an Item

console.log(repo.all().length); // 3
console.log(repo.getById(2)); // { id: 2, name: 'Apple', qty: 3, category: 'food' }
console.log(repo.getById(99)); // undefined

console.log(repo.update(2, { qty: 20 })); // { id: 2, name: 'Apple', qty: 20, category: 'food' }
console.log(repo.getById(2)?.qty); // 20
console.log(repo.update(99, { qty: 1 })); // undefined (no item 99)
console.log(repo.update(2, { id: 99, qty: 5 })); // { id: 2, name: 'Apple', qty: 5, category: 'food' } (id is protected)
console.log(apple.qty); // 3 (the original object was not changed)

console.log(repo.remove(1)); // true
console.log(repo.remove(1)); // false (already removed)
console.log(repo.all().map((i) => i.name)); // [ 'Apple', 'Cable' ]

try {
  repo.add(apple);
} catch (err) {
  if (err instanceof Error) {
    console.log(err.message); // Item with id 2 already exists
  }
}

const todos = createRepository<{ id: number; title: string }>();
todos.add({ id: 1, title: "Learn TS" });
console.log(todos.all()); // [ { id: 1, title: 'Learn TS' } ]

// ============================================================
// STEP 3: using the inventory functions
// A fresh list, so the numbers are easy to follow.
// ============================================================
const stock: Item[] = [
  { id: 1, name: "Pen", qty: 10, category: "tools", price: 5 },
  { id: 2, name: "Apple", qty: 3, category: "food" },
  { id: 3, name: "Cable", qty: 7, category: "electronics", price: 120 },
  { id: 4, name: "Hammer", qty: 2, category: "tools", price: 250 },
];

// lowStock: qty below the threshold
console.log(lowStock(stock, 5).map((i) => i.name)); // [ 'Apple', 'Hammer' ]
console.log(lowStock(stock, 1)); // []

// totalValue: Pen 50 + Apple 0 (no price) + Cable 840 + Hammer 500
console.log(totalValue(stock)); // 1390
console.log(totalValue([])); // 0
console.log(totalValue(repo.all())); // 840 (Apple has no price, Cable is 7 x 120)

// groupByCategory: every category is a key, even an empty one
const groups = groupByCategory(stock);
console.log(groups.tools.map((i) => i.name)); // [ 'Pen', 'Hammer' ]
console.log(groups.food.length); // 1
console.log(groups.electronics[0]?.name); // Cable
console.log(Object.keys(groups)); // [ 'tools', 'food', 'electronics' ]
console.log(groupByCategory([])); // { tools: [], food: [], electronics: [] }

// ============================================================
// STEP 4: parseCommand (validate unknown input)
// ============================================================
// show prints an object on ONE line (console.log wraps long objects)
const show = (value: unknown): void =>
  console.dir(value, { breakLength: Infinity }); // Node's way of printing an object, close to console.log. "breakLength: Infinity"-- Never wrap, keep it on one line

// valid input gives { ok: true, command }
show(
  parseCommand({
    kind: "add",
    name: "Nut",
    qty: 50,
    category: "tools",
    price: 2,
  }),
); // { ok: true, command: { kind: 'add', name: 'Nut', qty: 50, category: 'tools', price: 2 } }
show(parseCommand({ kind: "add", name: "  Rope ", qty: 4, category: "tools" })); // { ok: true, command: { kind: 'add', name: 'Rope', qty: 4, category: 'tools' } }
show(parseCommand({ kind: "list" })); // { ok: true, command: { kind: 'list' } }
show(parseCommand({ kind: "low-stock", threshold: 5 })); // { ok: true, command: { kind: 'low-stock', threshold: 5 } }
show(parseCommand({ kind: "remove", id: 2 })); // { ok: true, command: { kind: 'remove', id: 2 } }
show(parseCommand({ kind: "total" })); // { ok: true, command: { kind: 'total' } }
show(parseCommand(JSON.parse('{"kind":"list"}'))); // { ok: true, command: { kind: 'list' } } (JSON.parse gives any, which fits unknown)

// invalid input gives { ok: false, error }
show(parseCommand("add pen")); // { ok: false, error: 'Command must be an object' }
show(parseCommand(null)); // { ok: false, error: 'Command must be an object' }
show(parseCommand([1, 2])); // { ok: false, error: 'Command must be an object' }
show(parseCommand({})); // { ok: false, error: 'Unknown command: undefined' }
show(parseCommand({ kind: "sell" })); // { ok: false, error: 'Unknown command: "sell"' }
show(parseCommand({ kind: "add", name: "Nut", qty: "50", category: "tools" })); // { ok: false, error: 'add needs qty (a whole number, 0 or more)' }
show(parseCommand({ kind: "add", name: "Nut", qty: 5, category: "toys" })); // { ok: false, error: 'add needs a category: tools, food, electronics' }
show(parseCommand({ kind: "add", name: " ", qty: 5, category: "tools" })); // { ok: false, error: 'add needs a name (a non-empty string)' }
show(
  parseCommand({
    kind: "add",
    name: "Nut",
    qty: 5,
    category: "tools",
    price: -1,
  }),
); // { ok: false, error: 'price must be a number, 0 or more' }
show(parseCommand({ kind: "low-stock" })); // { ok: false, error: 'low-stock needs threshold (a whole number, 0 or more)' }
show(parseCommand({ kind: "remove", id: 1.5 })); // { ok: false, error: 'remove needs id (a whole number, 0 or more)' }

// using the result: check ok first, then check kind
const describeCommand = (input: unknown): string => {
  const result: ParseResult = parseCommand(input);
  if (!result.ok) {
    return `Error: ${result.error}`; // result is the failure shape here
  }
  const command: Command = result.command; // result is the success shape here

  switch (command.kind) {
    case "add":
      return `Add ${command.qty} x ${command.name}`;
    case "list":
      return "List all items";
    case "low-stock":
      return `Items below ${command.threshold}`;
    case "remove":
      return `Remove item ${command.id}`;
    case "total":
      return "Show total value";
  }
};

console.log(
  describeCommand({ kind: "add", name: "Nut", qty: 50, category: "tools" }),
); // Add 50 x Nut
console.log(describeCommand({ kind: "low-stock", threshold: 5 })); // Items below 5
console.log(describeCommand({ kind: "remove", id: 2 })); // Remove item 2
console.log(describeCommand({ kind: "sell" })); // Error: Unknown command: "sell"

// ============================================================
// STEP 5: save and load a JSON file
// The files are written to a data/ folder (add "data" to .gitignore).
// Everything async runs inside storageDemo().
// ============================================================
const FILE = "data/inventory.json";

const storageDemo = async (): Promise<void> => {
  // save the list, then load it back
  await saveItems(FILE, stock);
  const loaded = await loadItems(FILE);

  console.log(loaded.length); // 4
  console.log(loaded[1]?.name); // Apple
  console.log(totalValue(loaded)); // 1390
  console.log(JSON.stringify(loaded) === JSON.stringify(stock)); // true (nothing lost)

  // a file that does not exist yet gives an empty list
  console.log(await loadItems("data/does-not-exist.json")); // []

  // a file with the wrong shape is rejected
  await writeFile("data/bad-shape.json", '[{"id":"x"}]', "utf8");
  try {
    await loadItems("data/bad-shape.json");
  } catch (err) {
    if (err instanceof Error) {
      console.log(err.message); // File data/bad-shape.json does not contain a list of items
    }
  }

  // a file that is not valid JSON is rejected by JSON.parse
  await writeFile("data/corrupt.json", "{oops", "utf8");
  try {
    await loadItems("data/corrupt.json");
  } catch (err) {
    console.log(err instanceof SyntaxError); // true
  }

  // use it with the repository: load, add, save
  const repo2 = createRepository<Item>();
  for (const item of await loadItems(FILE)) {
    repo2.add(item);
  }
  repo2.add({ id: 5, name: "Cup", qty: 12, category: "food", price: 15 });
  await saveItems(FILE, repo2.all());
  console.log((await loadItems(FILE)).length); // 5
};

storageDemo();

// ============================================================
// Break it on purpose
// ============================================================
// const bad1: Item = { id: 3, name: "Toy", qty: 1, category: "toys" }; // Type '"toys"' is not assignable to type '"tools" | "food" | "electronics"'.ts(2322)
// const bad2: Item = { id: 3, name: "Nut", qty: "10", category: "food" }; // Type 'string' is not assignable to type 'number'.ts(2322)
// const bad3: NewItem = { id: 9, name: "Hammer", qty: 1, category: "tools" }; // Object literal may only specify known properties, and 'id' does not exist in type 'NewItem'.ts(2353)
// const bad4: Item = { id: 3, name: "Rope", qty: 2 }; // Property 'category' is missing in type '{ id: number; name: string; qty: number; }' but required in type 'Item'.ts(2741)
// const bad5: Category = "Tools"; // Type '"Tools"' is not assignable to type '"tools" | "food" | "electronics"'. Did you mean '"tools"'?ts(2820)
// const bad6 = createRepository<{ name: string }>(); // Property 'id' is missing in type '{ name: string; }' but required in type '{ id: number; }'.ts(2344)
// const bad7 = repo.add({ id: 4, name: "Nut", qty: 1 }); //  Property 'category' is missing in type '{ id: number; name: string; qty: number; }' but required in type 'Item'.ts(2345)
// const bad8 = repo.update(2, { qty: "5" }); // Type 'string' is not assignable to type 'number'.ts(2322)
// const bad9 = repo.update(2, { color: "red" }); // Object literal may only specify known properties, and 'color' does not exist in type 'Partial<Item>'.ts(2353)
// const bad10 = repo.getById(2).name; // Object is possibly 'undefined'.ts(2532)
// const bad11: Item = repo.getById(2); // Type 'undefined' is not assignable to type 'Item'.ts(2322)
// const bad12 = lowStock(stock); // Expected 2 arguments, but got 1.ts(2554)
// const bad13 = lowStock(stock, "5"); // Argument of type 'string' is not assignable to parameter of type 'number'.ts(2345)
// const bad14 = totalValue(stock, 1); // Expected 1 arguments, but got 2.ts(2554)
// const bad15: Record<Category, Item[]> = { tools: [], food: [] }; // Property 'electronics' is missing in type '{ tools: never[]; food: never[]; }' but required in type 'Record<"tools" | "food" | "electronics", Item[]>'.ts(2741)
// const bad16 = groupByCategory(stock).toys; // Property 'toys' does not exist on type 'Record<"tools" | "food" | "electronics", Item[]>'.ts(2339)
// const bad17: number = lowStock(stock, 5); // Type 'Item[]' is not assignable to type 'number'.ts(2322)
// const bad18 = parseCommand();                                               // Expected 1 arguments, but got 0.ts(2554)
// const bad19 = parseCommand({ kind: "list" }).command;                       // Property 'command' does not exist on type '{ ok: false; error: string; }'.ts(2339)
// const bad20: Command = { kind: "list", extra: 1 };                          // Object literal may only specify known properties, and 'extra' does not exist in type 'ListCommand'.ts(2353)
// const bad21: Command = { kind: "add", name: "x" };                          // Type '{ kind: "add"; name: string; }' is missing the following properties from type 'AddCommand': qty, categoryts(2322)
// const bad22 = (c: Command) => c.threshold;                                  // Property 'threshold' does not exist on type 'Command'.
// const bad23: Command = { kind: "sell" };                                    // Type '"sell"' is not assignable to type '"add" | "list" | "low-stock" | "remove" | "total"'.ts(2322)
// const bad24 = saveItems("x.json"); // Expected 2 arguments, but got 1.ts(2554)
// const bad25: Item[] = loadItems(FILE); // Type 'Promise<Item[]>' is missing the following properties from type 'Item[]': length, pop, push, concat, and 29 more.ts(2740)
// const bad26 = saveItems(FILE, [{ id: 1, name: "x" }]); // Type '{ id: number; name: string; }' is missing the following properties from type 'Item': qty, categoryts(2739)
// const bad27: number = saveItems(FILE, stock); // Type 'Promise<void>' is not assignable to type 'number'.ts(2322)
// const bad28 = loadItems(FILE).length; // Property 'length' does not exist on type 'Promise<Item[]>'.ts(2339)

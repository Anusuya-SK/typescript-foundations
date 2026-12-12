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

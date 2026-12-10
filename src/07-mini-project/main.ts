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
// Break it on purpose
// ============================================================
// const bad1: Item = { id: 3, name: "Toy", qty: 1, category: "toys" }; // Type '"toys"' is not assignable to type '"tools" | "food" | "electronics"'.ts(2322)
// const bad2: Item = { id: 3, name: "Nut", qty: "10", category: "food" }; // Type 'string' is not assignable to type 'number'.ts(2322)
// const bad3: NewItem = { id: 9, name: "Hammer", qty: 1, category: "tools" }; // Object literal may only specify known properties, and 'id' does not exist in type 'NewItem'.ts(2353)
// const bad4: Item = { id: 3, name: "Rope", qty: 2 }; // Property 'category' is missing in type '{ id: number; name: string; qty: number; }' but required in type 'Item'.ts(2741)
// const bad5: Category = "Tools"; // Type '"Tools"' is not assignable to type '"tools" | "food" | "electronics"'. Did you mean '"tools"'?ts(2820)

// ============================================================
// STEP 1: the types of the inventory manager
// This file only describes shapes. It has real exports, so it is
// already a module and does not need `export {};`.
// ============================================================

// ============================================================
// 1. Category: a fixed set of options (Part 3)
// Build the type FROM an array so one list gives both the runtime
// values and the type (as const + typeof + [number]).
// ============================================================
export const CATEGORIES = ["tools", "food", "electronics"] as const;
export type Category = (typeof CATEGORIES)[number]; // "tools" | "food" | "electronics"

// ============================================================
// 2. Item: an object type with an optional property (Part 2)
// ============================================================
export interface Item {
  id: number;
  name: string;
  qty: number;
  category: Category;
  price?: number; // optional: some items have no price yet
}

// ============================================================
// 3. NewItem: an Item before it has an id (Part 5, Omit)
// ============================================================
export type NewItem = Omit<Item, "id">;

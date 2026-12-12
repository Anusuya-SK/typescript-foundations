// ============================================================
// STEP 3: inventory functions
// Plain typed functions that work on a list of items. They do not
// care where the list comes from (repository, file, or anywhere).
// ============================================================
import type { Category, Item } from "./types";

// ============================================================
// 1. lowStock: items with a quantity BELOW the threshold
// ============================================================
export const lowStock = (items: Item[], threshold: number): Item[] => {
  return items.filter((i) => i.qty <= threshold);
};

// ============================================================
// 2. totalValue: sum of qty x price
// price is optional, so ?? 0 treats a missing price as 0 (Part 6)
// ============================================================
export const totalValue = (items: Item[]): number => {
  return items.reduce((sum, item) => sum + item.qty * (item.price ?? 0), 0);
};

// ============================================================
// 3. groupByCategory: Record<Category, Item[]> (Part 5)
// Record<Category, ...> needs EVERY category as a key, even empty
// ones. If you add a category to CATEGORIES later, TypeScript will
// flag this object until you add the new key here.
// ============================================================
export const groupByCategory = (items: Item[]): Record<Category, Item[]> => {
  const groups: Record<Category, Item[]> = {
    tools: [],
    food: [],
    electronics: [],
  };
  // .map is for making a new shelf, and here we're not making a new shelf. We're dropping boxes into bins.
  for (const item of items) {
    groups[item.category].push(item);
  }
  return groups;
};

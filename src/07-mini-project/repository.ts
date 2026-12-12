// ============================================================
// STEP 2: a generic repository
// One storage that works for ANY item type, as long as it has a
// numeric id. T extends { id: number } is the constraint (Part 4).
// ============================================================

// ============================================================
// 1. The shape of a repository (a generic interface, Part 4)
// ============================================================
export interface Repository<T extends { id: number }> {
  add(item: T): void;
  getById(id: number): T | undefined;
  update(id: number, changes: Partial<T>): T | undefined; // Partial<T>: Part 5
  remove(id: number): boolean;
  all(): T[];
}

// ============================================================
// 2. A function that creates one
// The items live inside the function (a closure), so the outside
// code can only use add, getById, update, remove and all.
// ============================================================
export const createRepository = <T extends { id: number }>(): Repository<T> => {
  let items: T[] = [];
  return {
    add(item) {
      if (items.some((i) => i.id === item.id)) {
        throw new Error(`Item with id ${item.id} already exists`);
      }
      items.push(item);
    },
    getById(id) {
      return items.find((i) => i.id === id);
    },
    update(id, changes) {
      const existing = items.find((i) => i.id == id);
      if (!existing) {
        return undefined; // nothing to update
      }
      // the final id keeps the id from being changed by accident
      const updated: T = { ...existing, ...changes, id };
      items = items.map((i) => (i.id === id ? updated : i));
      return updated;
    },
    remove(id) {
      const before = items.length;
      items = items.filter((i) => i.id !== id);
      return items.length < before; // true if something was removed
    },
    all() {
      return [...items]; // a copy, so outside code cannot change the inside list
    },
  };
};

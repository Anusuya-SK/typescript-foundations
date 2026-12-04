export {};

// ============================================================
// IDEA: constraints
// A plain <T> can be anything. A CONSTRAINT limits what T may be,
// using extends:
//   <T extends { length: number }>
// "T can be any type, as long as it has at least a numeric length."
// Here extends does NOT mean class inheritance. It means "must be
// assignable to", so T may have extra properties too.
// ============================================================

// ============================================================
// 1. JavaScript first (nothing stops a bad value)
// ============================================================
// const getLength = (x) => x.length;
// getLength("abc");   // 3
// getLength(42);      // error: number has no length

// ============================================================
// 2. The problem: a bare T could be anything
// ============================================================
// const bad0 = <T>(x: T) => x.length;   // Property 'length' does not exist on type 'T'.

// ============================================================
// 3. The fix: T extends { length: number }
// ============================================================
const getLength = <T extends { length: number }>(x: T): number => x.length;
console.log(getLength("abc")); // 3
console.log(getLength([1, 2])); // 2
console.log(getLength({ length: 10 })); // 10

// ============================================================
// 4. Constraint with an object shape: T extends { id: number }
// ============================================================
const findById = <T extends { id: number }>(
  items: T[],
  id: number,
): T | undefined => {
  return items.find((item) => item.id === id);
};

const users = [
  { id: 1, name: "Anu" },
  { id: 2, name: "Ravi" },
];

console.log(findById(users, 2)); // { id: 2, name: 'Ravi' }
console.log(findById(users, 9)); // undefined
console.log(findById(users, 1)?.name); // Anu (T keeps the name property)

// ============================================================
// 5. Constraint with an interface
// ============================================================
interface HasName {
  name: string;
}
const greetAll = <T extends HasName>(items: T[]): string[] =>
  items.map((item) => `Hello, ${item.name}`);

console.log(greetAll(users)); // [ 'Hello, Anu', 'Hello, Ravi' ]

// ============================================================
// 6. Constraint with a union: T extends string | number
// ============================================================
const toText = <T extends string | number>(value: T): string =>
  `Value ${value}`;

console.log(toText("a")); // Value: a
console.log(toText(5)); // Value: 5

// ============================================================
// 7. Why return T and not the constraint
// ============================================================
const pickFirst = <T extends { id: number }>(items: T[]): T => items[0];
const firstLoose = (items: { id: number }[]): { id: number } => items[0];

console.log(pickFirst(users).name); // Anu (full type kept, name is still known)
console.log(firstLoose(users)); // { id: 1, name: 'Anu' } (runs, but name is not allowed in the type)
// const bad1 = firstLoose(users).name;   // error:

// ============================================================
// 8. A constraint that depends on another parameter (preview)
// K must be a key of T. keyof is covered in Part 5.
// ============================================================
const getProp = <T, K extends keyof T>(obj: T, key: K): T[K] => obj[key];

console.log(getProp({ name: "Anu", age: 25 }, "name")); // Anu
console.log(getProp({ name: "Anu", age: 25 }, "age")); // 25
// const bad2 = getProp({ name: "Anu" }, "email");   // error:

// ============================================================
// 9. Preview of your mini project: Repository<T extends { id: number }>
// ============================================================
const makeRepo = <T extends { id: number }>() => {
  const items: T[] = [];
  return {
    add(item: T): void {
      items.push(item);
    },
    getById(id: number): T | undefined {
      return items.find((i) => i.id === id);
    },
    all(): T[] {
      return items;
    },
  };
};

interface Item {
  id: number;
  name: string;
  qty: number;
}

const repo = makeRepo<Item>();
repo.add({ id: 1, name: "Pen", qty: 10 });
repo.add({ id: 2, name: "Book", qty: 3 });
// repo.add({ id: 3, name: "Cup" });     // error:

console.log(repo.getById(2)); // { id: 2, name: 'Book', qty: 3 }
console.log(repo.all().length); // 2

// ============================================================
// 10. Break it on purpose (note the error message beside each)
// ============================================================
// const bad3 = getLength(42);                        // error:
// const bad4 = findById([{ name: "x" }], 1);         // error:
// const bad5 = toText(true);                         // error:
// const bad6 = makeRepo<{ name: string }>();         // error:
// const bad7 = repo.add({ id: 3, name: "Cup" });     // error:

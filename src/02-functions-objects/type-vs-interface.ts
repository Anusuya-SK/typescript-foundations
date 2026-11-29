export {};

// ============================================================
// IDEA: naming a shape
// `type` and `interface` give an object shape a NAME so you can
// reuse it instead of repeating { name: string; price: number }.
//   type Product = { name: string; price: number };
//   interface Product { name: string; price: number }
// For object shapes they behave almost the same.
// ============================================================

// ============================================================
// 1. The repetition problem (what we had in objects.ts)
// ============================================================
// const describe = (p: { name: string; price: number }): string => ...
// const makeProduct = (...): { name: string; price: number } => ...

// ============================================================
// 2. type alias for an object
// ============================================================
type Product = { name: string; price: number };

const describe = (p: Product): string => `${p.name} costs ${p.price}`;
const makeProduct = (name: string, price: number): Product => ({ name, price });

console.log(describe(makeProduct("Suzuki", 150000)));

// ============================================================
// 3. interface for an object
// ============================================================
interface User {
  name: string;
  age: number;
}
const user: User = { name: "Anu", age: 25 };
console.log(user.name);

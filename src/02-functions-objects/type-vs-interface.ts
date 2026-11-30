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

// ============================================================
// 4. Optional (?) and readonly with both
// ============================================================
type Item = { readonly id: number; name: string; email?: string };
interface Customer {
  readonly id: number;
  name: string;
  email?: string;
}
const item: Item = { id: 1, name: "Pen" };
const customer: Customer = { id: 1, name: "Ravi", email: "ravi@gmail.com" };
// item.id = 2;       // error:
// customer.id = 2;   // error:
console.log(item.name, customer.name);

// ============================================================
// 5. Extending a shape
// ============================================================
interface Vehicle {
  name: string;
  price: number;
}

// interface: extends
interface Bike extends Vehicle {
  hasABS: boolean;
}
const bike: Bike = { name: "Pulsar", price: 150000, hasABS: true };

// type: & (intersection)
type Car = { doors: number } & Vehicle; // type Car = Vehicle & { doors: number }; both lines are same
const car: Car = { name: "Swift", price: 700000, doors: 4 };

console.log(car.doors, bike.hasABS);

// ============================================================
// 6. Only type can name a union
// ============================================================
type Id = string | number;
// interface Id = string | number;   // error: an interface cannot be a union

const id1: Id = 101;
const id2: Id = "A-101";

type Status = "active" | "inactive"; // literal union
const status: Status = "active";

console.log(id1, id2, status);

// ============================================================
// 7. Declaration merging (only interface)
// ============================================================
interface Settings {
  theme: string;
}
interface Settings {
  fontSize: number;
}
// Both declarations merge into one: { theme: string; fontSize: number }
const settings: Settings = { theme: "dark", fontSize: 14 };
console.log(settings);

// type Config = { a: string };
// type Config = { b: number };      // error: Duplicate identifier 'Config'

// ============================================================
// 8. Which to use?
// ============================================================
// - Object shapes and classes: interface (common default)
// - Unions, literals, tuples, anything else: type
// - Either works for plain objects. Be consistent in a project.

// ============================================================
// 9. Break it on purpose (note the error message beside each)
// ============================================================
// const bad1: Car = { name: "Swift", price: 700000 };
// error TS2322: Type '{ name: string; price: number; }' is not assignable to type 'Car'.
//   Property 'doors' is missing in type '{ name: string; price: number; }' but required in type '{ doors: number; }'.

// const bad2: Id = true;
// error TS2322: Type 'boolean' is not assignable to type 'Id'.

// const bad3: User = { name: "Anu", age: "25" };
// error TS2322: Type 'string' is not assignable to type 'number'.

// const bad4: Bike = { name: "Pulsar", price: 150000 };
// error TS2741: Property 'hasABS' is missing in type '{ name: string; price: number; }' but required in type 'Bike'.

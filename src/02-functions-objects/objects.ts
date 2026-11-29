export {};

// ============================================================
// IDEA: object types
// An object type describes the SHAPE of an object: which
// properties it has and the type of each one.
//   Pattern: { property: type; property: type }
// - ?        makes a property optional (value is T | undefined)
// - readonly blocks reassignment after creation
// TypeScript then catches typos, missing, extra and wrong-type
// properties while you type, instead of at runtime.
// ============================================================

// ============================================================
// 1. JavaScript first (for comparison)
// ============================================================
// const user = { name: "Anu", age: 25 };
// console.log(user.nmae);    // undefined (typo, no warning)
// user.age = "twenty";       // allowed, age is now a string

// ============================================================
// 2. TypeScript: object type
// ============================================================
const user: { name: string; age: number } = { name: "Anu", age: 25 };
console.log(user.name); // Anu
//console.log(user.nmae); // error:
// user.age = "twenty";     // error:

// ============================================================
// 3. Optional property (?)
// ============================================================
const user2: { name: string; age: number; email?: string } = {
  name: "Anu",
  age: 25,
};
console.log(user2.email); // undefined, type is string | undefined

// ============================================================
// 4. readonly property
// ============================================================
const product: { readonly id: number; name: string; price: number } = {
  id: 1,
  name: "Honda",
  price: 200000,
};
product.name = "Yamaha"; // ok
product.price = 190000; // ok
// product.id = 2;      // error:

// ============================================================
// 5. Nested object
// ============================================================
const employee: { name: string; address: { city: string; pin: number } } = {
  name: "Meena",
  address: {
    city: "Bangalore",
    pin: 600001,
  },
};
console.log(employee.address.city); // Bangalore

// ============================================================
// 6. Array of objects
// ============================================================
const products: { name: string; price: number }[] = [
  { name: "Honda", price: 200000 },
  { name: "Yamaha", price: 180000 },
];
products.forEach((p) => console.log(p.name));

// ============================================================
// 7. Objects in functions (parameter and return)
// ============================================================
const describe = (p: { name: string; price: number }): string =>
  `${p.name} costs ${p.price}`;

const makeProduct = (
  name: string,
  price: number,
): { name: string; price: number } => ({ name, price });

console.log(describe(makeProduct("Suzuki", 150000)));
// Nested call (the output of one function used as the input of another).
// describe(makeProduct("Suzuki", 150000));
//          ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ this call runs first; its result is the argument

// ============================================================
// 8. Break it on purpose (note the error message beside each)
// ============================================================
// const a: { name: string; age: number } = { name: "Anu" };                  // error: missing property
// const b: { name: string; age: number } = { name: "Anu", age: 25, x: 1 };   // error: extra property
// const c: { name: string; age: number } = { name: "Anu", age: "25" };       // error: wrong type
// describe({ name: "Honda" });                                               // error:

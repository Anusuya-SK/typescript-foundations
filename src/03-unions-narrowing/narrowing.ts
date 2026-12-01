export {};

// ============================================================
// IDEA: narrowing
// A union (string | number) is wide. A check (typeof, ===, in,
// instanceof) tells TypeScript which one it is INSIDE that block,
// so it allows the matching methods and properties.
// The narrowing only lasts inside the block that passed the check.
// ============================================================

// ============================================================
// 1. JavaScript first (the checks already exist in JS)
// ============================================================
// const double = (v) => {
//   if (typeof v === "string") return v.repeat(2);
//   return v * 2;
// };
// console.log(double("Anu"));
// TypeScript uses these same runtime checks to know the type.

// ============================================================
// 2. typeof (for primitives)
// ============================================================
const double = (v: string | number): string | number => {
  if (typeof v === "string") return v.repeat(2); // v is string
  return v * 2; // v is number (string was ruled out)
};
console.log(double("ab"), double(4)); // abab 8

// ============================================================
// 3. === equality (literals, null, undefined)
// ============================================================
type Direction = "up" | "down";
const move = (d: Direction): string => {
  if (d === "up") {
    return "Going up";
  }
  return "Going down"; // d is "down" here
};

const shout = (v: string | null): string => {
  if (v === null) {
    return "nothing";
  }
  return v.toUpperCase(); // v is string
};

console.log(move("up")); // Going up
console.log(move("down")); // Going down
console.log(shout(null)); // nothing
console.log(shout("hi")); // HI

// ============================================================
// 4. Truthiness check
// ============================================================
const length = (s?: string): number => {
  if (s) {
    return s.length; // s is string (undefined and "" are ruled out)
  }
  return 0;
};

console.log(length("hello")); // 5
console.log(length()); // 0

// ============================================================
// 5. in operator (for object shapes)
// ============================================================
type Cat = { meow: () => string };
type Dog = { bark: () => string };

const speak = (pet: Cat | Dog): string => {
  if ("meow" in pet) {
    return pet.meow(); // pet is Cat
  }
  return pet.bark(); // pet is Dog
};
console.log(speak({ meow: () => "Meow" })); // Meow
console.log(speak({ bark: () => "Woof" })); // Woof

// ============================================================
// 6. instanceof (for classes such as Date and Error)
// ============================================================
const when = (d: Date | string): string => {
  if (d instanceof Date) {
    return d.toISOString(); // d is Date
  }
  return d; // d is string
};
console.log(when("today")); // today
console.log(when(new Date(0))); // 1970-01-01T00:00:00.000Z

// ============================================================
// 7. Array.isArray
// ============================================================
const toList = (v: string | string[]): string[] => {
  return Array.isArray(v) ? v : [v];
};
console.log(toList("a")); // [ 'a' ]
console.log(toList(["a", "b"])); // [ 'a', 'b' ]

// ============================================================
// 8. Discriminated union (a shared literal property, "kind")
// ============================================================
type Square = { kind: "square"; side: number };
type Circle = { kind: "circle"; radius: number };
type Shape = Square | Circle;

const area = (v: Shape): number => {
  if (v.kind === "circle") {
    return Math.PI * v.radius ** 2; // v is Circle
  }
  return v.side ** 2; // v is square
};
console.log(area({ kind: "square", side: 3 })); // 9
console.log(area({ kind: "circle", radius: 1 })); // 3.141592653589793

// ============================================================
// 9. Break it on purpose (note the error message beside each)
// ============================================================
// const bad1 = (v: string | number) => v.toUpperCase();         // error:
// const bad2 = (pet: Cat | Dog) => pet.meow();                  // error:
// const bad3 = (s: Shape) => s.radius;                          // error:
// const bad4 = (v: string | number) => {
//   if (typeof v === "string") {
//     v.toUpperCase();
//   }
//   return v.toUpperCase();                                     // error: narrowing ended with the block
// };
